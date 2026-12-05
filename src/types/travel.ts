export type TourCategorySlug = 'domestic' | 'umrah' | 'international';

export type InquiryCategory =
  | 'Domestic Tours'
  | 'Umrah Packages'
  | 'International Tours'
  | 'Visa Assistance'
  | 'General Inquiry';

export type VisualVariant =
  | 'photo'
  | 'alpine-lake'
  | 'emerald-valley'
  | 'pine-ridge'
  | 'skyline-arch'
  | 'coastal-limestone'
  | 'caspian-flame'
  | 'desert-heritage'
  | 'atoll-horizon'
  | 'continental-grand';

export interface ItineraryDay {
  day: string;
  title: string;
  summary: string;
}

export interface DestinationFaq {
  question: string;
  answer: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  regionLabel: string;
  category: TourCategorySlug;
  popular: boolean;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  description: string;
  locationAndAccess: string;
  bestTravelSeason: string;
  recommendedDuration: string;
  travelRoutes: string[];
  highlights: string[];
  accommodationConsiderations: string;
  familyTravelInfo: string;
  budgetGuidance: string;
  travelNotes: string[];
  itinerary: ItineraryDay[];
  faqs: DestinationFaq[];
  relatedSlugs: string[];
  imageUrl?: string;
  imageAlt: string;
  visualVariant: VisualVariant;
}

export interface TourPackage {
  id: string;
  slug: string;
  name: string;
  destinationSlug: string;
  destinationName: string;
  category: TourCategorySlug;
  subCategory: string;
  duration: string;
  departureCity: string;
  hotelCategory: string;
  flightDetails: string;
  distanceFromHaram?: string;
  transportArrangements: string;
  visaAssistance: string;
  travelDates: string;
  priceText: string;
  availabilityStatus: string;
  includedServices: string[];
  exclusions: string[];
  featured: boolean;
  summary: string;
}

export interface VisaCountryInfo {
  id: string;
  country: string;
  slug: string;
  urlSlug: string;
  seoTitle: string;
  seoDescription: string;
  visaTypes: string[];
  documentChecklist: string[];
  applicationProcess: string[];
  estimatedProcessingTime: string;
  visaFeeNote: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
  lastVerifiedDate: string;
  notes: string;
}

export interface VisaFaq {
  id: string;
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: 'Pakistan Destinations' | 'Umrah Planning' | 'International Travel' | 'Visa Guides';
  directAnswer: string;
  summary: string;
  authorName: string;
  authorRole: string;
  reviewerName: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  comparisonTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  sources: {
    label: string;
    url: string;
  }[];
  relatedDestinationSlugs: string[];
  relatedServicePath: string;
  relatedServiceLabel: string;
}

export interface AeoQuestionItem {
  id: string;
  question: string;
  category: 'Domestic Tours' | 'Umrah' | 'Visas & Documents' | 'Booking & Planning';
  directAnswer: string;
  details: string[];
  relatedLinkLabel: string;
  relatedLinkPath: string;
  sourceNote?: string;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  destination: string;
  travelMonth: string;
  tripType: string;
  comment: string;
  approved: boolean;
  submittedAt: string;
}

export interface TeamConsultant {
  name: string;
  role: string;
  focusArea: string;
  bio: string;
}

export interface CompanyInfo {
  brandName: string;
  domain: string;
  headline: string;
  introduction: string;
  mission: string;
  vision: string;
  customerApproach: string;
  servicesOverview: string[];
  whyChooseUs: {
    title: string;
    description: string;
  }[];
  teamConsultants: TeamConsultant[];
  serviceCitiesPakistan: string[];
  whatsappNumber: string;
  contactPhone: string;
  contactEmail: string;
  officeAddress: string;
  businessHours: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
  };
  privacyUpdatedAt: string;
  termsUpdatedAt: string;
  bookingPolicyUpdatedAt: string;
}

export interface SiteContent {
  destinations: Destination[];
  packages: TourPackage[];
  visaCountries: VisaCountryInfo[];
  visaFaqs: VisaFaq[];
  articles: BlogArticle[];
  aeoQuestions: AeoQuestionItem[];
  companyInfo: CompanyInfo;
  updatedAt: string;
}

export interface InquiryRecord {
  id: string;
  referenceId: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  destination: string;
  category: InquiryCategory;
  travelDate: string;
  travelers: number;
  message: string;
  sourcePage: string;
  status: 'new' | 'reviewed' | 'responded';
  emailSent: boolean;
}

export interface PublicRuntimeConfig {
  whatsappNumber: string;
  contactPhone: string;
  contactEmail: string;
  officeAddress: string;
  businessHours: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
  };
  emailIntegrationConfigured: boolean;
}

export interface ConversionAnalyticsSummary {
  totalWhatsAppClicks: number;
  totalPhoneClicks: number;
  totalPackageViews: number;
  totalInquiries: number;
  topLandingPages: { path: string; count: number }[];
}
