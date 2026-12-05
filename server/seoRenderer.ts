import type { PublicRuntimeConfig, SiteContent } from '../src/types/travel.ts';

const DOMAIN = 'https://mjtravelandtours.com';
const HERO_IMAGE_URL = `${DOMAIN}/src/assets/images/hero_hunza_peaks_1796317770782.jpg`;

interface ResolvedRouteSeo {
  statusCode: number;
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article';
  ogImage: string;
  preloadHero: boolean;
  breadcrumbs: { name: string; url: string }[];
  extraSchemas: Record<string, unknown>[];
  ssrMainHtml: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean || '/';
}

function buildOrgGraph(content: SiteContent, config: PublicRuntimeConfig): Record<string, unknown> {
  const org: Record<string, unknown> = {
    '@type': ['Organization', 'TravelAgency'],
    '@id': `${DOMAIN}/#organization`,
    name: content.companyInfo.brandName,
    url: DOMAIN,
    logo: `${DOMAIN}/assets/aistudio/MJ_Travel___Tours_Globe_Logo_1f791dd4.png`,
    description: content.companyInfo.introduction,
    areaServed: [
      { '@type': 'Country', name: 'Pakistan' },
      { '@type': 'Country', name: 'Saudi Arabia' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Türkiye' }
    ]
  };

  if (config.contactEmail) {
    org.email = config.contactEmail;
  }
  if (config.contactPhone) {
    org.telephone = config.contactPhone;
  }
  if (config.officeAddress) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: config.officeAddress,
      addressCountry: 'PK'
    };
  }
  if (config.businessHours) {
    org.openingHours = config.businessHours;
  }
  const sameAs = [config.socialLinks.facebook, config.socialLinks.instagram, config.socialLinks.linkedin].filter(
    (url) => Boolean(url && url.startsWith('https://'))
  );
  if (sameAs.length > 0) {
    org.sameAs = sameAs;
  }

  return org;
}

export function resolveRouteSeo(
  rawUrl: string,
  content: SiteContent,
  config: PublicRuntimeConfig
): ResolvedRouteSeo {
  const pathname = normalizePath(rawUrl);

  let statusCode = 200;
  let title = 'MJ Travel & Tours – Pakistan Tours, Umrah & International Travel';
  let description =
    'Discover Pakistan, experience the spiritual journey of Umrah, and explore international holiday packages and visa guidance with MJ Travel & Tours.';
  let canonicalUrl = `${DOMAIN}${pathname === '/' ? '/' : pathname}`;
  let robots = 'index, follow, max-image-preview:large, max-snippet:-1';
  let ogType: 'website' | 'article' = 'website';
  let ogImage = HERO_IMAGE_URL;
  let preloadHero = false;
  const breadcrumbs: { name: string; url: string }[] = [{ name: 'Home', url: `${DOMAIN}/` }];
  const extraSchemas: Record<string, unknown>[] = [];
  let ssrMainHtml = '';

  if (pathname === '/') {
    preloadHero = true;
    ssrMainHtml = `
      <section>
        <h1>Your Journey. Our Passion.</h1>
        <p>Discover Pakistan, experience the spiritual journey of Umrah, and explore the world with MJ Travel &amp; Tours.</p>
        <h2>Core Travel Categories</h2>
        <ul>
          <li><a href="/domestic-tours">Domestic Tours in Pakistan</a></li>
          <li><a href="/umrah-packages">Umrah Packages from Pakistan</a></li>
          <li><a href="/international-tours">International Holiday Packages</a></li>
          <li><a href="/visa-information">Visa Assistance &amp; Country Guidance</a></li>
          <li><a href="/blog">Pakistan &amp; International Travel Guides</a></li>
          <li><a href="/travel-questions">Travel Answers &amp; FAQs</a></li>
        </ul>
        <h2>Popular Destinations</h2>
        <ul>
          ${content.destinations
            .filter((d) => d.popular)
            .map((d) => {
              const href =
                d.category === 'domestic'
                  ? `/domestic-tours/${d.slug}`
                  : d.category === 'international'
                    ? `/international-tours/${d.slug}`
                    : '/umrah-packages';
              return `<li><a href="${href}">${escapeHtml(d.name)} — ${escapeHtml(d.tagline)}</a></li>`;
            })
            .join('')}
        </ul>
      </section>
    `;
  } else if (pathname === '/domestic-tours') {
    title = 'Pakistan Tour Packages – Hunza, Skardu, Swat, Naran & Neelum | MJ Travel & Tours';
    description =
      'Explore Northern Pakistan tour packages for Hunza, Skardu, Naran Kaghan, Swat Kalam, Murree, Gilgit, Neelum Valley, and Fairy Meadows.';
    breadcrumbs.push({ name: 'Domestic Tours', url: canonicalUrl });
    const domDest = content.destinations.filter((d) => d.category === 'domestic');
    ssrMainHtml = `
      <section>
        <h1>Domestic Tours Across Northern Pakistan</h1>
        <p>Customized family, honeymoon, and sightseeing tours across Gilgit-Baltistan, Khyber Pakhtunkhwa, Murree Galiyat, and Azad Kashmir.</p>
        <ul>
          ${domDest
            .map(
              (d) =>
                `<li><h2><a href="/domestic-tours/${d.slug}">${escapeHtml(d.name)}</a></h2><p>${escapeHtml(d.description)}</p></li>`
            )
            .join('')}
        </ul>
      </section>
    `;
  } else if (pathname.startsWith('/domestic-tours/')) {
    const slug = pathname.replace('/domestic-tours/', '');
    const dest = content.destinations.find((d) => d.slug === slug && d.category === 'domestic');
    if (dest) {
      title = dest.seoTitle;
      description = dest.seoDescription;
      if (dest.imageUrl) ogImage = `${DOMAIN}${dest.imageUrl}`;
      breadcrumbs.push({ name: 'Domestic Tours', url: `${DOMAIN}/domestic-tours` });
      breadcrumbs.push({ name: dest.name, url: canonicalUrl });
      extraSchemas.push({
        '@type': 'TouristDestination',
        name: dest.name,
        description: dest.description,
        url: canonicalUrl
      });
      if (dest.faqs.length > 0) {
        extraSchemas.push({
          '@type': 'FAQPage',
          mainEntity: dest.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer }
          }))
        });
      }
      ssrMainHtml = `
        <article>
          <h1>${escapeHtml(dest.name)} Tour Packages &amp; Guide</h1>
          <p>${escapeHtml(dest.description)}</p>
          <h2>Location &amp; Accessibility</h2>
          <p>${escapeHtml(dest.locationAndAccess)}</p>
          <h2>Best Time to Visit</h2>
          <p>${escapeHtml(dest.bestTravelSeason)} · Recommended Duration: ${escapeHtml(dest.recommendedDuration)}</p>
          <h2>Key Attractions</h2>
          <ul>${dest.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
          <h2>Frequently Asked Questions</h2>
          ${dest.faqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}
        </article>
      `;
    } else {
      statusCode = 404;
    }
  } else if (pathname === '/umrah-packages') {
    title = 'Umrah Packages From Pakistan – Economy, Standard, Premium & Family | MJ Travel & Tours';
    description =
      'Respectful, well-organized Umrah travel planning from Islamabad, Lahore, Karachi, and Peshawar for Makkah and Madinah.';
    breadcrumbs.push({ name: 'Umrah Packages', url: canonicalUrl });
    const umrahPkgs = content.packages.filter((p) => p.category === 'umrah');
    ssrMainHtml = `
      <section>
        <h1>Umrah Packages From Pakistan</h1>
        <p>Economy, Standard, Premium, Family, and Customized Umrah coordination for Makkah al-Mukarramah and Madinah al-Munawwarah.</p>
        <ul>
          ${umrahPkgs
            .map(
              (p) =>
                `<li><h2><a href="/umrah-packages/${p.slug}">${escapeHtml(p.name)}</a></h2><p>${escapeHtml(p.summary)} (${escapeHtml(p.duration)})</p></li>`
            )
            .join('')}
        </ul>
      </section>
    `;
  } else if (pathname.startsWith('/umrah-packages/')) {
    const tierSlug = pathname.replace('/umrah-packages/', '');
    const pkg = content.packages.find((p) => p.category === 'umrah' && p.slug === tierSlug);
    if (pkg) {
      title = `${pkg.name} From Pakistan | MJ Travel & Tours`;
      description = `${pkg.summary} Departure support from Islamabad, Lahore, Karachi, and Peshawar with Umrah visa guidance.`;
      ogImage = `${DOMAIN}/src/assets/images/dest_makkah_haram_1796317771593.jpg`;
      breadcrumbs.push({ name: 'Umrah Packages', url: `${DOMAIN}/umrah-packages` });
      breadcrumbs.push({ name: pkg.name, url: canonicalUrl });
      ssrMainHtml = `
        <article>
          <h1>${escapeHtml(pkg.name)}</h1>
          <p>${escapeHtml(pkg.summary)}</p>
          <p>Duration: ${escapeHtml(pkg.duration)} · Departure: ${escapeHtml(pkg.departureCity)}</p>
          <ul>${pkg.includedServices.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
        </article>
      `;
    } else {
      statusCode = 404;
    }
  } else if (pathname === '/international-tours') {
    title = 'International Tour Packages From Pakistan – Dubai, Turkey, Malaysia | MJ Travel & Tours';
    description =
      'Explore Dubai, Turkey, Malaysia, Thailand, Azerbaijan, Saudi Arabia, Maldives, and Europe holiday itineraries from Pakistan.';
    breadcrumbs.push({ name: 'International Tours', url: canonicalUrl });
    const intlDest = content.destinations.filter((d) => d.category === 'international');
    ssrMainHtml = `
      <section>
        <h1>International Tours From Pakistan</h1>
        <ul>
          ${intlDest
            .map(
              (d) =>
                `<li><h2><a href="/international-tours/${d.slug}">${escapeHtml(d.name)}</a></h2><p>${escapeHtml(d.description)}</p></li>`
            )
            .join('')}
        </ul>
      </section>
    `;
  } else if (pathname.startsWith('/international-tours/')) {
    const slug = pathname.replace('/international-tours/', '');
    const dest = content.destinations.find((d) => d.slug === slug && d.category === 'international');
    if (dest) {
      title = dest.seoTitle;
      description = dest.seoDescription;
      if (dest.imageUrl) ogImage = `${DOMAIN}${dest.imageUrl}`;
      breadcrumbs.push({ name: 'International Tours', url: `${DOMAIN}/international-tours` });
      breadcrumbs.push({ name: dest.name, url: canonicalUrl });
      extraSchemas.push({
        '@type': 'TouristDestination',
        name: dest.name,
        description: dest.description,
        url: canonicalUrl
      });
      ssrMainHtml = `
        <article>
          <h1>${escapeHtml(dest.name)} Tour Packages From Pakistan</h1>
          <p>${escapeHtml(dest.description)}</p>
          <p>Best Season: ${escapeHtml(dest.bestTravelSeason)} · Duration: ${escapeHtml(dest.recommendedDuration)}</p>
          <ul>${dest.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
        </article>
      `;
    } else {
      statusCode = 404;
    }
  } else if (pathname === '/visa-information') {
    title = 'Visa Assistance Pakistan – Requirements & Official Guidance | MJ Travel & Tours';
    description =
      'Country-wise visa checklists, processing guidance, and official embassy links for Pakistani citizens traveling to Saudi Arabia, UAE, Turkey, Malaysia, Thailand, Azerbaijan, and Schengen.';
    breadcrumbs.push({ name: 'Visa Information', url: canonicalUrl });
    extraSchemas.push({
      '@type': 'FAQPage',
      mainEntity: content.visaFaqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    });
    ssrMainHtml = `
      <section>
        <h1>Visa Information &amp; Policy Guidance for Pakistani Travelers</h1>
        <p>Visa information is provided for general guidance and may change without notice. Final requirements and approval decisions are determined by the relevant embassy, consulate, or immigration authority.</p>
        <ul>
          ${content.visaCountries
            .map(
              (v) =>
                `<li><h2><a href="/visa-information/${v.urlSlug}">${escapeHtml(v.country)}</a></h2><p>${escapeHtml(v.estimatedProcessingTime)}</p></li>`
            )
            .join('')}
        </ul>
      </section>
    `;
  } else if (pathname.startsWith('/visa-information/')) {
    const urlSlug = pathname.replace('/visa-information/', '');
    const visa = content.visaCountries.find((v) => v.urlSlug === urlSlug || v.slug === urlSlug);
    if (visa) {
      canonicalUrl = `${DOMAIN}/visa-information/${visa.urlSlug}`;
      title = visa.seoTitle;
      description = visa.seoDescription;
      breadcrumbs.push({ name: 'Visa Information', url: `${DOMAIN}/visa-information` });
      breadcrumbs.push({ name: visa.country, url: canonicalUrl });
      ssrMainHtml = `
        <article>
          <h1>${escapeHtml(visa.country)} Visa Information for Pakistani Citizens</h1>
          <p>Last Verified: ${escapeHtml(visa.lastVerifiedDate)}</p>
          <p>Visa information is provided for general guidance and may change without notice. Final requirements and approval decisions are determined by the relevant embassy, consulate, or immigration authority.</p>
          <h2>Document Checklist</h2>
          <ul>${visa.documentChecklist.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
          <p>Official Source: <a href="${escapeHtml(visa.officialPortalUrl)}">${escapeHtml(visa.officialPortalLabel)}</a></p>
        </article>
      `;
    } else {
      statusCode = 404;
    }
  } else if (pathname === '/blog') {
    title = 'Pakistan & International Travel Guides | MJ Travel & Tours';
    description =
      'Expert-reviewed travel guides for Hunza, Skardu, Northern Pakistan, Umrah preparation, packing checklists, Dubai, Turkey, and visa applications.';
    breadcrumbs.push({ name: 'Travel Guides', url: canonicalUrl });
    ssrMainHtml = `
      <section>
        <h1>Travel Guides &amp; Planning Articles</h1>
        <ul>
          ${content.articles
            .map(
              (a) =>
                `<li><h2><a href="/blog/${a.slug}">${escapeHtml(a.title)}</a></h2><p>${escapeHtml(a.directAnswer)}</p></li>`
            )
            .join('')}
        </ul>
      </section>
    `;
  } else if (pathname.startsWith('/blog/')) {
    const slug = pathname.replace('/blog/', '');
    const article = content.articles.find((a) => a.slug === slug);
    if (article) {
      ogType = 'article';
      title = article.seoTitle;
      description = article.seoDescription;
      breadcrumbs.push({ name: 'Travel Guides', url: `${DOMAIN}/blog` });
      breadcrumbs.push({ name: article.title, url: canonicalUrl });
      extraSchemas.push({
        '@type': 'Article',
        headline: article.title,
        description: article.seoDescription,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        author: { '@type': 'Organization', name: article.authorName },
        publisher: { '@id': `${DOMAIN}/#organization` },
        mainEntityOfPage: canonicalUrl
      });
      ssrMainHtml = `
        <article>
          <h1>${escapeHtml(article.title)}</h1>
          <p>${escapeHtml(article.directAnswer)}</p>
          ${article.sections
            .map(
              (sec) =>
                `<h2>${escapeHtml(sec.heading)}</h2>${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`
            )
            .join('')}
        </article>
      `;
    } else {
      statusCode = 404;
    }
  } else if (pathname === '/travel-questions') {
    title = 'Pakistan Travel, Umrah & Visa Questions Answered | MJ Travel & Tours';
    description =
      'Clear, direct answers to common questions about Hunza tour costs, best season, Skardu days needed, Umrah inclusions, and Pakistani visa applications.';
    breadcrumbs.push({ name: 'Travel Questions', url: canonicalUrl });
    extraSchemas.push({
      '@type': 'FAQPage',
      mainEntity: content.aeoQuestions.map((q) => ({
        '@type': 'Question',
        name: q.question,
        acceptedAnswer: { '@type': 'Answer', text: `${q.directAnswer} ${q.details.join(' ')}` }
      }))
    });
    ssrMainHtml = `
      <section>
        <h1>Travel Planning Answers &amp; Guidance</h1>
        ${content.aeoQuestions
          .map((q) => `<h2>${escapeHtml(q.question)}</h2><p>${escapeHtml(q.directAnswer)}</p>`)
          .join('')}
      </section>
    `;
  } else if (pathname === '/about-us') {
    title = 'About MJ Travel & Tours – Mission, Editorial Standards & Service Reach';
    description =
      'Learn about MJ Travel & Tours, our planning consultants, transparent quotation approach, and Pakistan domestic, Umrah, and international travel services.';
    breadcrumbs.push({ name: 'About Us', url: canonicalUrl });
    ssrMainHtml = `<section><h1>About MJ Travel &amp; Tours</h1><p>${escapeHtml(content.companyInfo.introduction)}</p></section>`;
  } else if (pathname === '/contact') {
    title = 'Contact MJ Travel & Tours – Book Pakistan, Umrah & Global Trips';
    description =
      'Contact MJ Travel & Tours to request custom quotes for Pakistan domestic tours, Umrah packages from Islamabad, Lahore, or Karachi, and visa guidance.';
    breadcrumbs.push({ name: 'Contact', url: canonicalUrl });
    ssrMainHtml = `<section><h1>Contact MJ Travel &amp; Tours</h1><p>Request customized quotes for domestic Pakistan tours, Umrah, international holidays, and visa guidance.</p></section>`;
  } else if (pathname === '/booking-and-cancellation-policy') {
    title = 'Booking, Cancellation & Refund Policy | MJ Travel & Tours';
    description =
      'Transparent booking confirmation, supplier cancellation, and refund policy for MJ Travel & Tours.';
    breadcrumbs.push({ name: 'Booking & Cancellation Policy', url: canonicalUrl });
    ssrMainHtml = `<section><h1>Booking, Cancellation &amp; Refund Policy</h1><p>All bookings are confirmed in writing after live supplier verification.</p></section>`;
  } else if (pathname === '/privacy-policy') {
    title = 'Privacy Policy | MJ Travel & Tours';
    description = 'Privacy Policy detailing how MJ Travel & Tours handles customer inquiry records.';
    breadcrumbs.push({ name: 'Privacy Policy', url: canonicalUrl });
    ssrMainHtml = `<section><h1>Privacy Policy</h1></section>`;
  } else if (pathname === '/terms-and-conditions') {
    title = 'Terms & Conditions | MJ Travel & Tours';
    description = 'Terms and Conditions governing inquiries, quotations, and visa guidance at MJ Travel & Tours.';
    breadcrumbs.push({ name: 'Terms & Conditions', url: canonicalUrl });
    ssrMainHtml = `<section><h1>Terms &amp; Conditions</h1></section>`;
  } else if (pathname === '/admin') {
    title = 'Agency Portal | MJ Travel & Tours';
    description = 'Protected agency content and inquiry management portal.';
    robots = 'noindex, nofollow';
    ssrMainHtml = `<section><h1>Agency Portal</h1></section>`;
  } else {
    statusCode = 404;
  }

  if (statusCode === 404) {
    title = 'Page Not Found (404) | MJ Travel & Tours';
    description = 'The requested page could not be found on MJ Travel & Tours.';
    robots = 'noindex, follow';
    ssrMainHtml = `
      <section>
        <h1>Page Not Found</h1>
        <p>The page you requested does not exist or has moved. Browse <a href="/">Home</a>, <a href="/domestic-tours">Domestic Tours</a>, <a href="/umrah-packages">Umrah Packages</a>, or <a href="/visa-information">Visa Information</a>.</p>
      </section>
    `;
  }

  return {
    statusCode,
    title,
    description,
    canonicalUrl,
    robots,
    ogType,
    ogImage,
    preloadHero,
    breadcrumbs,
    extraSchemas,
    ssrMainHtml
  };
}

export function injectSeoIntoHtml(
  templateHtml: string,
  rawUrl: string,
  content: SiteContent,
  config: PublicRuntimeConfig
): { html: string; statusCode: number } {
  const seo = resolveRouteSeo(rawUrl, content, config);

  const gscCode = process.env.VITE_GSC_VERIFICATION?.trim();
  const bingCode = process.env.VITE_BING_VERIFICATION?.trim();

  const graph: Record<string, unknown>[] = [
    buildOrgGraph(content, config),
    {
      '@type': 'WebSite',
      '@id': `${DOMAIN}/#website`,
      url: `${DOMAIN}/`,
      name: content.companyInfo.brandName,
      publisher: { '@id': `${DOMAIN}/#organization` }
    },
    {
      '@type': 'WebPage',
      '@id': `${seo.canonicalUrl}#webpage`,
      url: seo.canonicalUrl,
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': `${DOMAIN}/#website` },
      inLanguage: 'en-PK'
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: seo.breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: b.url
      }))
    },
    ...seo.extraSchemas
  ];

  const metaTags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`,
    `<meta property="og:locale" content="en_PK" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:site_name" content="MJ Travel &amp; Tours" />`,
    `<meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`,
    gscCode ? `<meta name="google-site-verification" content="${escapeHtml(gscCode)}" />` : '',
    bingCode ? `<meta name="msvalidate.01" content="${escapeHtml(bingCode)}" />` : '',
    seo.preloadHero
      ? `<link rel="preload" as="image" href="/src/assets/images/hero_hunza_peaks_1796317770782.jpg" fetchpriority="high" />`
      : '',
    `<script id="ssr-structured-data" type="application/ld+json">${safeJsonLd({
      '@context': 'https://schema.org',
      '@graph': graph
    })}</script>`
  ]
    .filter(Boolean)
    .join('\n    ');

  let html = templateHtml;
  // Replace head SEO block between markers
  const headRegex = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/;
  if (headRegex.test(html)) {
    html = html.replace(headRegex, `<!-- SEO_HEAD_START -->\n    ${metaTags}\n    <!-- SEO_HEAD_END -->`);
  }

  // Inject pre-rendered crawlable HTML inside #root
  const ssrShell = `<div data-ssr-shell="true" class="max-w-4xl mx-auto px-6 py-12 text-[#172033]"><header><a href="/">MJ Travel &amp; Tours</a></header><main>${seo.ssrMainHtml}</main></div>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${ssrShell}</div>`);

  return { html, statusCode: seo.statusCode };
}
