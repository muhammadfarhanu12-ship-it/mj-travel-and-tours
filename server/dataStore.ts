import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_SITE_CONTENT } from '../src/data/defaultContent.ts';
import type { ConversionAnalyticsSummary, CustomerReview, InquiryRecord, SiteContent } from '../src/types/travel.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const CONTENT_FILE = path.join(DATA_DIR, 'site-content.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const ADMIN_AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');
const ANALYTICS_FILE = path.join(DATA_DIR, 'analytics.json');

export interface AdminAuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

interface StoredAnalytics {
  whatsappClicks: number;
  phoneClicks: number;
  packageViews: number;
  landingPages: Record<string, number>;
}

const DEFAULT_ANALYTICS: StoredAnalytics = {
  whatsappClicks: 0,
  phoneClicks: 0,
  packageViews: 0,
  landingPages: {}
};

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function atomicWriteJson(filePath: string, data: unknown): void {
  ensureDataDir();
  const tempPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempPath, filePath);
}

function safeReadJson<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) {
      return fallback;
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getSiteContent(): SiteContent {
  const stored = safeReadJson<SiteContent | null>(CONTENT_FILE, null);
  if (!stored) {
    return DEFAULT_SITE_CONTENT;
  }
  return {
    ...DEFAULT_SITE_CONTENT,
    ...stored,
    destinations: stored.destinations?.length ? stored.destinations : DEFAULT_SITE_CONTENT.destinations,
    packages: stored.packages?.length ? stored.packages : DEFAULT_SITE_CONTENT.packages,
    visaCountries: stored.visaCountries?.length ? stored.visaCountries : DEFAULT_SITE_CONTENT.visaCountries,
    visaFaqs: stored.visaFaqs?.length ? stored.visaFaqs : DEFAULT_SITE_CONTENT.visaFaqs,
    articles: stored.articles?.length ? stored.articles : DEFAULT_SITE_CONTENT.articles,
    aeoQuestions: stored.aeoQuestions?.length ? stored.aeoQuestions : DEFAULT_SITE_CONTENT.aeoQuestions,
    companyInfo: {
      ...DEFAULT_SITE_CONTENT.companyInfo,
      ...(stored.companyInfo || {}),
      teamConsultants: stored.companyInfo?.teamConsultants?.length
        ? stored.companyInfo.teamConsultants
        : DEFAULT_SITE_CONTENT.companyInfo.teamConsultants,
      serviceCitiesPakistan: stored.companyInfo?.serviceCitiesPakistan?.length
        ? stored.companyInfo.serviceCitiesPakistan
        : DEFAULT_SITE_CONTENT.companyInfo.serviceCitiesPakistan,
      socialLinks: {
        ...DEFAULT_SITE_CONTENT.companyInfo.socialLinks,
        ...(stored.companyInfo?.socialLinks || {})
      }
    }
  };
}

export function saveSiteContent(nextContent: SiteContent): SiteContent {
  const sanitized: SiteContent = {
    ...nextContent,
    updatedAt: new Date().toISOString().slice(0, 10)
  };
  atomicWriteJson(CONTENT_FILE, sanitized);
  return sanitized;
}

export function getInquiries(): InquiryRecord[] {
  return safeReadJson<InquiryRecord[]>(INQUIRIES_FILE, []);
}

export function saveInquiries(inquiries: InquiryRecord[]): void {
  atomicWriteJson(INQUIRIES_FILE, inquiries);
}

export function getReviews(): CustomerReview[] {
  return safeReadJson<CustomerReview[]>(REVIEWS_FILE, []);
}

export function saveReviews(reviews: CustomerReview[]): void {
  atomicWriteJson(REVIEWS_FILE, reviews);
}

export function recordConversionEvent(
  eventType: 'whatsapp_click' | 'phone_click' | 'package_view' | 'page_view',
  pagePath: string
): void {
  const current = safeReadJson<StoredAnalytics>(ANALYTICS_FILE, {
    ...DEFAULT_ANALYTICS,
    landingPages: {}
  });
  if (eventType === 'whatsapp_click') current.whatsappClicks += 1;
  if (eventType === 'phone_click') current.phoneClicks += 1;
  if (eventType === 'package_view') current.packageViews += 1;
  if (eventType === 'page_view' && pagePath) {
    const cleanPath = pagePath.slice(0, 120);
    current.landingPages[cleanPath] = (current.landingPages[cleanPath] || 0) + 1;
  }
  atomicWriteJson(ANALYTICS_FILE, current);
}

export function getConversionSummary(inquiryCount: number): ConversionAnalyticsSummary {
  const current = safeReadJson<StoredAnalytics>(ANALYTICS_FILE, DEFAULT_ANALYTICS);
  const topLandingPages = Object.entries(current.landingPages || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([landingPath, count]) => ({ path: landingPath, count }));

  return {
    totalWhatsAppClicks: current.whatsappClicks || 0,
    totalPhoneClicks: current.phoneClicks || 0,
    totalPackageViews: current.packageViews || 0,
    totalInquiries: inquiryCount,
    topLandingPages
  };
}

export function getAdminAuthRecord(): AdminAuthRecord | null {
  return safeReadJson<AdminAuthRecord | null>(ADMIN_AUTH_FILE, null);
}

export function claimAdminAuthRecord(password: string): boolean {
  ensureDataDir();
  if (fs.existsSync(ADMIN_AUTH_FILE)) {
    return false;
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  const record: AdminAuthRecord = {
    salt,
    hash,
    createdAt: new Date().toISOString()
  };
  const tempPath = `${ADMIN_AUTH_FILE}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(record, null, 2), 'utf8');
  try {
    fs.linkSync(tempPath, ADMIN_AUTH_FILE);
    fs.unlinkSync(tempPath);
    return true;
  } catch {
    if (fs.existsSync(tempPath)) {
      fs.unlinkSync(tempPath);
    }
    return false;
  }
}

export function verifyClaimedAdminPassword(password: string): boolean {
  const record = getAdminAuthRecord();
  if (!record) return false;
  const computed = crypto.scryptSync(password, record.salt, 64);
  const stored = Buffer.from(record.hash, 'hex');
  if (computed.length !== stored.length) return false;
  return crypto.timingSafeEqual(computed, stored);
}
