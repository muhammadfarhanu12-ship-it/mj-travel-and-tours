export interface KeywordClusterMapping {
  cluster: 'Travel Agency' | 'Domestic Tourism' | 'Umrah' | 'International Tourism' | 'Visa Guidance';
  primaryIntent: string;
  targetPath: string;
  primaryKeyword: string;
  supportingKeywords: string[];
  searchVolumeStatus: string;
}

export const PAKISTAN_KEYWORD_MAP: KeywordClusterMapping[] = [
  {
    cluster: 'Travel Agency',
    primaryIntent: 'Commercial / Branded Agency Discovery in Pakistan',
    targetPath: '/',
    primaryKeyword: 'travel and tours Pakistan',
    supportingKeywords: [
      'travel agency in Pakistan',
      'tour operators in Pakistan',
      'best travel agency in Pakistan',
      'MJ Travel & Tours'
    ],
    searchVolumeStatus: 'Verify live impressions & volume in Google Search Console / Google Ads Keyword Planner'
  },
  {
    cluster: 'Travel Agency',
    primaryIntent: 'Local & Regional Service Coverage Across Pakistani Cities',
    targetPath: '/contact',
    primaryKeyword: 'travel agency Islamabad Lahore Karachi Rawalpindi',
    supportingKeywords: [
      'travel consultant Pakistan',
      'tour booking Pakistan',
      'customized holiday planner Pakistan'
    ],
    searchVolumeStatus: 'Verify regional city demand in Google Search Console before launching dedicated branch pages'
  },
  {
    cluster: 'Domestic Tourism',
    primaryIntent: 'Domestic Tour Hub — Pakistan Mountain & Valley Packages',
    targetPath: '/domestic-tours',
    primaryKeyword: 'Pakistan tour packages',
    supportingKeywords: [
      'northern areas tour packages',
      'family tour packages Pakistan',
      'honeymoon packages Pakistan',
      'Pakistan sightseeing tours'
    ],
    searchVolumeStatus: 'Verify seasonal peak queries (March–August) in Search Console'
  },
  {
    cluster: 'Domestic Tourism',
    primaryIntent: 'Destination Commercial & Planning Intent — Hunza',
    targetPath: '/domestic-tours/hunza-tour-packages',
    primaryKeyword: 'Hunza tour packages',
    supportingKeywords: [
      'Hunza Valley trip from Islamabad',
      'Hunza family tour',
      'best time to visit Hunza'
    ],
    searchVolumeStatus: 'Verify in Search Console'
  },
  {
    cluster: 'Domestic Tourism',
    primaryIntent: 'Destination Commercial & Planning Intent — Skardu',
    targetPath: '/domestic-tours/skardu-tour-packages',
    primaryKeyword: 'Skardu tour packages',
    supportingKeywords: [
      'Skardu flight and road tour',
      'Deosai Shangrila tour',
      'how many days required for Skardu'
    ],
    searchVolumeStatus: 'Verify in Search Console'
  },
  {
    cluster: 'Domestic Tourism',
    primaryIntent: 'Destination Commercial & Planning Intent — Naran, Swat, Murree, Gilgit, Neelum, Fairy Meadows',
    targetPath: '/domestic-tours/naran-kaghan-tour-packages',
    primaryKeyword: 'Naran Kaghan tour packages',
    supportingKeywords: [
      'Swat tour packages',
      'Murree tour packages',
      'Gilgit tour packages',
      'Neelum Valley tour packages',
      'Fairy Meadows tour packages'
    ],
    searchVolumeStatus: 'Mapped one-to-one to each dedicated destination page URL'
  },
  {
    cluster: 'Umrah',
    primaryIntent: 'Umrah Packages Hub From Pakistan',
    targetPath: '/umrah-packages',
    primaryKeyword: 'Umrah packages from Pakistan',
    supportingKeywords: [
      'Umrah packages 2027 Pakistan',
      'Umrah packages from Islamabad',
      'Umrah packages from Lahore',
      'Umrah packages from Karachi'
    ],
    searchVolumeStatus: 'Verify seasonal Ramadan & Rabi-ul-Awwal spikes in Search Console'
  },
  {
    cluster: 'Umrah',
    primaryIntent: 'Specific Umrah Package Tiers',
    targetPath: '/umrah-packages/economy-umrah',
    primaryKeyword: 'economy Umrah packages',
    supportingKeywords: [
      'family Umrah packages',
      'private Umrah packages',
      'standard Umrah packages',
      'premium Umrah packages'
    ],
    searchVolumeStatus: 'Each tier has its own canonical sub-page under /umrah-packages/:tierSlug'
  },
  {
    cluster: 'International Tourism',
    primaryIntent: 'International Holidays From Pakistan Hub',
    targetPath: '/international-tours',
    primaryKeyword: 'international tour packages from Pakistan',
    supportingKeywords: [
      'Dubai tour packages from Pakistan',
      'Turkey tour packages from Pakistan',
      'Malaysia tour packages from Pakistan',
      'Thailand tour packages from Pakistan',
      'Azerbaijan tour packages from Pakistan',
      'Maldives tour packages from Pakistan'
    ],
    searchVolumeStatus: 'Dedicated country pages under /international-tours/:slug'
  },
  {
    cluster: 'Visa Guidance',
    primaryIntent: 'Informational & Pre-Application Visa Guidance Hub',
    targetPath: '/visa-information',
    primaryKeyword: 'visa assistance Pakistan',
    supportingKeywords: [
      'visa requirements for Pakistani citizens',
      'visa application documents Pakistan',
      'Dubai visa information for Pakistanis',
      'Turkey visa requirements for Pakistani citizens',
      'Schengen visa information Pakistan'
    ],
    searchVolumeStatus: 'Country-specific canonical guides under /visa-information/:slug'
  }
];

export const LEGACY_REDIRECTS: Record<string, string> = {
  '/domestic-tours/hunza-gilgit': '/domestic-tours/hunza-tour-packages',
  '/domestic-tours/skardu': '/domestic-tours/skardu-tour-packages',
  '/domestic-tours/naran-kaghan': '/domestic-tours/naran-kaghan-tour-packages',
  '/domestic-tours/swat-kalam': '/domestic-tours/swat-tour-packages',
  '/domestic-tours/murree-galiyat': '/domestic-tours/murree-tour-packages',
  '/international-tours/dubai-uae': '/international-tours/dubai-tour-packages',
  '/international-tours/turkey': '/international-tours/turkey-tour-packages',
  '/international-tours/malaysia': '/international-tours/malaysia-tour-packages',
  '/international-tours/thailand': '/international-tours/thailand-tour-packages',
  '/international-tours/azerbaijan': '/international-tours/azerbaijan-tour-packages',
  '/international-tours/saudi-arabia': '/international-tours/saudi-arabia-tour-packages',
  '/international-tours/maldives': '/international-tours/maldives-tour-packages',
  '/international-tours/europe': '/international-tours/europe-tour-packages',
  '/blog/travel-guides': '/blog'
};
