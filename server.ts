import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import dotenv from 'dotenv';
import express from 'express';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';
import { LEGACY_REDIRECTS } from './src/data/seoArchitecture.ts';
import {
  claimAdminAuthRecord,
  getAdminAuthRecord,
  getConversionSummary,
  getInquiries,
  getReviews,
  getSiteContent,
  recordConversionEvent,
  saveInquiries,
  saveReviews,
  saveSiteContent,
  verifyClaimedAdminPassword
} from './server/dataStore.ts';
import { injectSeoIntoHtml } from './server/seoRenderer.ts';
import type {
  CustomerReview,
  InquiryCategory,
  InquiryRecord,
  PublicRuntimeConfig,
  SiteContent
} from './src/types/travel.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const DOMAIN = 'https://mjtravelandtours.com';

const VALID_INQUIRY_CATEGORIES: ReadonlySet<InquiryCategory> = new Set([
  'Domestic Tours',
  'Umrah Packages',
  'International Tours',
  'Visa Assistance',
  'General Inquiry'
]);

const rateLimitMap = new Map<string, number[]>();
const recentInquirySignatures = new Map<string, number>();

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(key) || []).filter((ts) => now - ts < windowMs);
  if (timestamps.length >= maxRequests) {
    rateLimitMap.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  rateLimitMap.set(key, timestamps);
  return true;
}

function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + 1000 * 60 * 60 * 12
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(authHeader: string | undefined): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction): void {
  if (!verifyAdminToken(req.headers.authorization)) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  next();
}

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function sanitizeDigits(value: string): string {
  return value.replace(/[^0-9]/g, '').slice(0, 20);
}

function isEmailTransportConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      (process.env.CONTACT_EMAIL || getSiteContent().companyInfo.contactEmail)
  );
}

function getPublicRuntimeConfig(content: SiteContent): PublicRuntimeConfig {
  const envWhatsapp = process.env.WHATSAPP_NUMBER ? sanitizeDigits(process.env.WHATSAPP_NUMBER) : '';
  const storedWhatsapp = content.companyInfo.whatsappNumber
    ? sanitizeDigits(content.companyInfo.whatsappNumber)
    : '';
  const envPhone = process.env.CONTACT_PHONE?.trim() || '';
  return {
    whatsappNumber: envWhatsapp || storedWhatsapp,
    contactPhone: envPhone || content.companyInfo.contactPhone || '',
    contactEmail: process.env.CONTACT_EMAIL || content.companyInfo.contactEmail || '',
    officeAddress: content.companyInfo.officeAddress || '',
    businessHours: content.companyInfo.businessHours || '',
    socialLinks: content.companyInfo.socialLinks,
    emailIntegrationConfigured: isEmailTransportConfigured()
  };
}

async function sendInquiryEmail(inquiry: InquiryRecord, recipientEmail: string): Promise<boolean> {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !recipientEmail) {
    return false;
  }
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;
  const textBody = [
    `New Travel Inquiry (${inquiry.referenceId})`,
    `Submitted At: ${inquiry.createdAt}`,
    `Customer Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Phone / WhatsApp: ${inquiry.phone}`,
    `Category: ${inquiry.category}`,
    `Destination: ${inquiry.destination || 'Not specified'}`,
    `Preferred Travel Date: ${inquiry.travelDate || 'Flexible'}`,
    `Travelers: ${inquiry.travelers}`,
    `Source Page: ${inquiry.sourcePage}`,
    `Message:`,
    inquiry.message || '(No additional notes provided)'
  ].join('\n');

  await transporter.sendMail({
    from: fromAddress,
    to: recipientEmail,
    replyTo: inquiry.email,
    subject: `[MJ Travel & Tours] ${inquiry.category} Inquiry - ${inquiry.name} (${inquiry.referenceId})`,
    text: textBody
  });
  return true;
}

function buildUrlSetXml(entries: { path: string; priority: string; freq: string; lastmod?: string }[]): string {
  const nodes = entries
    .map(
      (entry) => `  <url>
    <loc>${DOMAIN}${entry.path}</loc>${entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : ''}
    <changefreq>${entry.freq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${nodes}\n</urlset>\n`;
}

function buildSitemapIndexXml(lastmod: string): string {
  const sitemaps = [
    '/sitemap-pages.xml',
    '/sitemap-destinations.xml',
    '/sitemap-packages.xml',
    '/sitemap-articles.xml',
    '/sitemap-images.xml'
  ];
  const nodes = sitemaps
    .map(
      (loc) => `  <sitemap>
    <loc>${DOMAIN}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${nodes}\n</sitemapindex>\n`;
}

function buildImageSitemapXml(content: SiteContent): string {
  const withImages = content.destinations.filter((d) => Boolean(d.imageUrl));
  const nodes = withImages
    .map((d) => {
      const pagePath =
        d.category === 'domestic'
          ? `/domestic-tours/${d.slug}`
          : d.category === 'international'
            ? `/international-tours/${d.slug}`
            : '/umrah-packages';
      return `  <url>
    <loc>${DOMAIN}${pagePath}</loc>
    <image:image>
      <image:loc>${DOMAIN}${d.imageUrl}</image:loc>
      <image:title>${d.name.replace(/&/g, '&amp;')}</image:title>
      <image:caption>${d.imageAlt.replace(/&/g, '&amp;')}</image:caption>
    </image:image>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${nodes}\n</urlset>\n`;
}

function sendCompressedHtml(req: express.Request, res: express.Response, statusCode: number, html: string): void {
  const acceptEncoding = req.headers['accept-encoding'] || '';
  res.status(statusCode);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  if (typeof acceptEncoding === 'string' && acceptEncoding.includes('gzip')) {
    const gz = zlib.gzipSync(Buffer.from(html, 'utf8'));
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Vary', 'Accept-Encoding');
    res.send(gz);
    return;
  }
  res.send(html);
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // Cache headers for generated images & immutable assets
  app.use('/src/assets', (_req, res, next) => {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    next();
  });

  // 301 Permanent Redirects for legacy URLs
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const clean = req.path.length > 1 && req.path.endsWith('/') ? req.path.slice(0, -1) : req.path;
    const redirectTarget = LEGACY_REDIRECTS[clean];
    if (redirectTarget) {
      res.redirect(301, redirectTarget);
      return;
    }
    next();
  });

  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain');
    res.send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${DOMAIN}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (_req, res) => {
    const content = getSiteContent();
    res.type('application/xml');
    res.send(buildSitemapIndexXml(content.updatedAt));
  });

  app.get('/sitemap-pages.xml', (_req, res) => {
    const content = getSiteContent();
    const pages = [
      { path: '/', priority: '1.0', freq: 'weekly', lastmod: content.updatedAt },
      { path: '/domestic-tours', priority: '0.9', freq: 'weekly', lastmod: content.updatedAt },
      { path: '/umrah-packages', priority: '0.9', freq: 'weekly', lastmod: content.updatedAt },
      { path: '/international-tours', priority: '0.9', freq: 'weekly', lastmod: content.updatedAt },
      { path: '/visa-information', priority: '0.9', freq: 'weekly', lastmod: content.updatedAt },
      { path: '/blog', priority: '0.8', freq: 'weekly', lastmod: content.updatedAt },
      { path: '/travel-questions', priority: '0.8', freq: 'weekly', lastmod: content.updatedAt },
      { path: '/about-us', priority: '0.7', freq: 'monthly', lastmod: content.updatedAt },
      { path: '/contact', priority: '0.8', freq: 'monthly', lastmod: content.updatedAt },
      { path: '/booking-and-cancellation-policy', priority: '0.5', freq: 'yearly', lastmod: content.companyInfo.bookingPolicyUpdatedAt },
      { path: '/privacy-policy', priority: '0.4', freq: 'yearly', lastmod: content.companyInfo.privacyUpdatedAt },
      { path: '/terms-and-conditions', priority: '0.4', freq: 'yearly', lastmod: content.companyInfo.termsUpdatedAt }
    ];
    res.type('application/xml');
    res.send(buildUrlSetXml(pages));
  });

  app.get('/sitemap-destinations.xml', (_req, res) => {
    const content = getSiteContent();
    const destUrls = content.destinations
      .filter((d) => d.category === 'domestic' || d.category === 'international')
      .map((d) => ({
        path: d.category === 'domestic' ? `/domestic-tours/${d.slug}` : `/international-tours/${d.slug}`,
        priority: '0.8',
        freq: 'monthly',
        lastmod: content.updatedAt
      }));
    const visaUrls = content.visaCountries.map((v) => ({
      path: `/visa-information/${v.urlSlug}`,
      priority: '0.8',
      freq: 'weekly',
      lastmod: v.lastVerifiedDate
    }));
    res.type('application/xml');
    res.send(buildUrlSetXml([...destUrls, ...visaUrls]));
  });

  app.get('/sitemap-packages.xml', (_req, res) => {
    const content = getSiteContent();
    const umrahTiers = content.packages
      .filter((p) => p.category === 'umrah')
      .map((p) => ({
        path: `/umrah-packages/${p.slug}`,
        priority: '0.8',
        freq: 'weekly',
        lastmod: content.updatedAt
      }));
    res.type('application/xml');
    res.send(buildUrlSetXml(umrahTiers));
  });

  app.get('/sitemap-articles.xml', (_req, res) => {
    const content = getSiteContent();
    const articleUrls = content.articles.map((a) => ({
      path: `/blog/${a.slug}`,
      priority: '0.7',
      freq: 'monthly',
      lastmod: a.updatedAt
    }));
    res.type('application/xml');
    res.send(buildUrlSetXml(articleUrls));
  });

  app.get('/sitemap-images.xml', (_req, res) => {
    const content = getSiteContent();
    res.type('application/xml');
    res.send(buildImageSitemapXml(content));
  });

  app.get('/api/content', (_req, res) => {
    const content = getSiteContent();
    const approvedReviews = getReviews().filter((r) => r.approved);
    res.json({
      content,
      reviews: approvedReviews,
      config: getPublicRuntimeConfig(content)
    });
  });

  app.post('/api/analytics/event', (req, res) => {
    const body = req.body as { type?: string; path?: string };
    const allowed = new Set(['whatsapp_click', 'phone_click', 'package_view', 'page_view']);
    if (!body.type || !allowed.has(body.type)) {
      res.status(400).json({ error: 'Invalid event type.' });
      return;
    }
    recordConversionEvent(
      body.type as 'whatsapp_click' | 'phone_click' | 'package_view' | 'page_view',
      sanitizeString(body.path, 120)
    );
    res.status(204).end();
  });

  app.post('/api/inquiries', async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`inquiry:${ip}`, 8, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many inquiries submitted recently. Please wait a few minutes and try again.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const honeypot = sanitizeString(body.website, 100);
    if (honeypot.length > 0) {
      res.status(400).json({ error: 'Invalid form submission.' });
      return;
    }

    const renderedAt = typeof body.formRenderedAt === 'number' ? body.formRenderedAt : 0;
    if (renderedAt > 0 && Date.now() - renderedAt < 1200) {
      res.status(400).json({ error: 'Please complete the inquiry form before submitting.' });
      return;
    }

    const name = sanitizeString(body.name, 100);
    const email = sanitizeString(body.email, 160).toLowerCase();
    const phone = sanitizeString(body.phone, 35);
    const destination = sanitizeString(body.destination, 120);
    const categoryRaw = sanitizeString(body.category, 60) as InquiryCategory;
    const travelDate = sanitizeString(body.travelDate, 40);
    const travelersNum = Number(body.travelers);
    const message = sanitizeString(body.message, 2000);
    const sourcePage = sanitizeString(body.sourcePage, 120) || '/';

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const phoneDigits = sanitizeDigits(phone);
    if (phoneDigits.length < 7) {
      res.status(400).json({ error: 'Please enter a valid phone or WhatsApp number.' });
      return;
    }

    const category: InquiryCategory = VALID_INQUIRY_CATEGORIES.has(categoryRaw)
      ? categoryRaw
      : 'General Inquiry';

    if (!Number.isInteger(travelersNum) || travelersNum < 1 || travelersNum > 100) {
      res.status(400).json({ error: 'Number of travelers must be between 1 and 100.' });
      return;
    }

    const signature = crypto
      .createHash('sha256')
      .update(`${email}|${category}|${destination}|${travelDate}|${message}`)
      .digest('hex');

    const now = Date.now();
    const lastSubmittedAt = recentInquirySignatures.get(signature);
    if (lastSubmittedAt && now - lastSubmittedAt < 5 * 60 * 1000) {
      res.status(409).json({
        error: 'A matching inquiry was already received moments ago. Our team has recorded your request.'
      });
      return;
    }

    const referenceId = `MJ-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${crypto
      .randomBytes(2)
      .toString('hex')
      .toUpperCase()}`;

    const content = getSiteContent();
    const recipientEmail = process.env.CONTACT_EMAIL || content.companyInfo.contactEmail || '';
    const record: InquiryRecord = {
      id: crypto.randomUUID(),
      referenceId,
      createdAt: new Date().toISOString(),
      name,
      email,
      phone,
      destination,
      category,
      travelDate,
      travelers: travelersNum,
      message,
      sourcePage,
      status: 'new',
      emailSent: false
    };

    let emailSent = false;
    let emailError = false;
    const emailConfigured = isEmailTransportConfigured();

    if (emailConfigured && recipientEmail) {
      try {
        emailSent = await sendInquiryEmail(record, recipientEmail);
      } catch (err) {
        console.error('SMTP email dispatch failed:', err);
        emailError = true;
      }
    }

    record.emailSent = emailSent;
    const existing = getInquiries();
    existing.unshift(record);
    saveInquiries(existing.slice(0, 500));
    recentInquirySignatures.set(signature, now);

    res.status(201).json({
      ok: true,
      stored: true,
      emailSent,
      emailConfigured,
      emailError,
      referenceId: record.referenceId,
      message: emailSent
        ? `Inquiry ${record.referenceId} has been recorded and forwarded to our travel desk.`
        : emailConfigured
          ? `Inquiry ${record.referenceId} was saved securely in our portal, though email forwarding encountered an issue. Please also connect via WhatsApp if urgent.`
          : `Inquiry ${record.referenceId} was saved securely in our agency portal. Automated email forwarding is not yet configured on this server (see .env.example for SMTP setup).`
    });
  });

  app.post('/api/reviews', (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`review:${ip}`, 4, 30 * 60 * 1000)) {
      res.status(429).json({ error: 'Please wait before submitting another travel review.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (sanitizeString(body.website, 100).length > 0) {
      res.status(400).json({ error: 'Invalid submission.' });
      return;
    }

    const customerName = sanitizeString(body.customerName, 80);
    const destination = sanitizeString(body.destination, 100);
    const travelMonth = sanitizeString(body.travelMonth, 40);
    const tripType = sanitizeString(body.tripType, 60);
    const comment = sanitizeString(body.comment, 1000);

    if (customerName.length < 2 || destination.length < 2 || comment.length < 15) {
      res
        .status(400)
        .json({ error: 'Please provide your name, destination, and at least 15 characters describing your experience.' });
      return;
    }

    const newReview: CustomerReview = {
      id: crypto.randomUUID(),
      customerName,
      destination,
      travelMonth: travelMonth || 'Recent Trip',
      tripType: tripType || 'Traveler',
      comment,
      approved: false,
      submittedAt: new Date().toISOString()
    };

    const reviews = getReviews();
    reviews.unshift(newReview);
    saveReviews(reviews.slice(0, 200));

    res.status(201).json({
      ok: true,
      message: 'Thank you for sharing your travel feedback. It has been submitted for agency review before publication.'
    });
  });

  // Admin auth status & first-run claim
  app.get('/api/admin/auth-status', (_req, res) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    const claimed = Boolean(getAdminAuthRecord());
    res.json({
      hasEnvPasscode: Boolean(envPass),
      isClaimed: claimed,
      requiresSetup: !envPass && !claimed
    });
  });

  app.post('/api/admin/setup', (req, res) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    if (envPass) {
      res.status(403).json({ error: 'Admin passcode is managed by environment configuration.' });
      return;
    }
    const password = sanitizeString((req.body as Record<string, unknown>).password, 128);
    if (password.length < 8) {
      res.status(400).json({ error: 'Please choose an admin password of at least 8 characters.' });
      return;
    }
    const claimed = claimAdminAuthRecord(password);
    if (!claimed) {
      res.status(409).json({ error: 'Admin access has already been claimed. Please sign in.' });
      return;
    }
    res.json({ ok: true, token: signAdminToken() });
  });

  app.post('/api/admin/login', (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`admin-login:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many sign-in attempts. Please try again later.' });
      return;
    }
    const password = sanitizeString((req.body as Record<string, unknown>).password, 128);
    const envPass = process.env.ADMIN_PASSCODE?.trim();

    let valid = false;
    if (envPass) {
      const a = Buffer.from(password);
      const b = Buffer.from(envPass);
      valid = a.length === b.length && crypto.timingSafeEqual(a, b);
    } else if (getAdminAuthRecord()) {
      valid = verifyClaimedAdminPassword(password);
    } else {
      res.status(400).json({ error: 'Admin access has not been set up yet.' });
      return;
    }

    if (!valid) {
      res.status(401).json({ error: 'Invalid admin password.' });
      return;
    }
    res.json({ ok: true, token: signAdminToken() });
  });

  app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
    const inquiries = getInquiries();
    res.json({
      content: getSiteContent(),
      inquiries,
      reviews: getReviews(),
      analytics: getConversionSummary(inquiries.length),
      emailIntegrationConfigured: isEmailTransportConfigured()
    });
  });

  app.put('/api/admin/content', requireAdmin, (req, res) => {
    const incoming = req.body as SiteContent;
    if (
      !incoming ||
      !Array.isArray(incoming.destinations) ||
      !Array.isArray(incoming.packages) ||
      !Array.isArray(incoming.visaCountries)
    ) {
      res.status(400).json({ error: 'Invalid content payload structure.' });
      return;
    }
    const saved = saveSiteContent(incoming);
    res.json({ ok: true, content: saved });
  });

  app.patch('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
    const id = req.params.id;
    const status = sanitizeString((req.body as Record<string, unknown>).status, 20);
    if (status !== 'new' && status !== 'reviewed' && status !== 'responded') {
      res.status(400).json({ error: 'Invalid inquiry status.' });
      return;
    }
    const inquiries = getInquiries();
    const target = inquiries.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    target.status = status;
    saveInquiries(inquiries);
    res.json({ ok: true, inquiry: target });
  });

  app.patch('/api/admin/reviews/:id', requireAdmin, (req, res) => {
    const id = req.params.id;
    const approved = Boolean((req.body as Record<string, unknown>).approved);
    const reviews = getReviews();
    const target = reviews.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ error: 'Review not found.' });
      return;
    }
    target.approved = approved;
    saveReviews(reviews);
    res.json({ ok: true, review: target });
  });

  app.delete('/api/admin/reviews/:id', requireAdmin, (req, res) => {
    const id = req.params.id;
    const reviews = getReviews().filter((item) => item.id !== id);
    saveReviews(reviews);
    res.json({ ok: true });
  });

  if (!IS_PRODUCTION) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom'
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        const rawTemplate = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
        const transformed = await vite.transformIndexHtml(url, rawTemplate);
        const content = getSiteContent();
        const config = getPublicRuntimeConfig(content);
        const { html, statusCode } = injectSeoIntoHtml(transformed, url, content, config);
        sendCompressedHtml(req, res, statusCode, html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1y',
        immutable: true
      })
    );
    app.get('*', (req, res) => {
      const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
      const content = getSiteContent();
      const config = getPublicRuntimeConfig(content);
      const { html, statusCode } = injectSeoIntoHtml(template, req.originalUrl, content, config);
      sendCompressedHtml(req, res, statusCode, html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MJ Travel & Tours server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
