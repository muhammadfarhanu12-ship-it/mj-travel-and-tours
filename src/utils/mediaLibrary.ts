import type { Destination, TourPackage, VisualVariant } from '../types/travel.ts';

export interface MediaAssetRef {
  imageUrl?: string;
  imageAlt: string;
  visualVariant: VisualVariant;
}

const ARTICLE_MEDIA: Record<string, MediaAssetRef> = {
  'best-places-to-visit-in-pakistan': {
    imageUrl: '/src/assets/images/dest_naran_saiful_malook_1796384285106.jpg',
    imageAlt: 'Crystal turquoise Lake Saif-ul-Malook surrounded by alpine peaks in Naran Kaghan Pakistan',
    visualVariant: 'photo'
  },
  'hunza-travel-guide': {
    imageUrl: '/src/assets/images/hero_hunza_peaks_1796317770782.jpg',
    imageAlt: 'Hunza Valley snow-capped Karakoram mountains at golden hour in Northern Pakistan',
    visualVariant: 'photo'
  },
  'skardu-travel-guide': {
    imageUrl: '/src/assets/images/dest_skardu_lake_1796317770848.jpg',
    imageAlt: 'Upper Kachura emerald alpine lake reflecting Karakoram mountains in Skardu Pakistan',
    visualVariant: 'photo'
  },
  'pakistan-northern-areas-travel-guide': {
    imageUrl: '/src/assets/images/dest_swat_kalam_valley_1796384285027.jpg',
    imageAlt: 'Swat Kalam lush pine cedar forest and rushing alpine river in Northern Pakistan',
    visualVariant: 'photo'
  },
  'umrah-preparation-guide-for-pakistani-travelers': {
    imageUrl: '/src/assets/images/dest_makkah_haram_1796317771593.jpg',
    imageAlt: 'Masjid al-Haram courtyard in Makkah illuminated at twilight',
    visualVariant: 'photo'
  },
  'umrah-packing-checklist': {
    imageUrl: '/src/assets/images/dest_madinah_nabawi_1796317772137.jpg',
    imageAlt: 'Al-Masjid an-Nabawi courtyard and shading canopies in Madinah at dawn',
    visualVariant: 'photo'
  },
  'international-travel-checklist-for-pakistanis': {
    imageUrl: '/src/assets/images/dest_malaysia_kuala_lumpur_1796384285943.jpg',
    imageAlt: 'Kuala Lumpur illuminated Petronas Twin Towers skyline at twilight',
    visualVariant: 'photo'
  },
  'visa-application-guides-pakistan': {
    imageUrl: '/src/assets/images/dest_azerbaijan_baku_skyline_1796384287275.jpg',
    imageAlt: 'Baku waterfront boulevard and Flame Towers overlooking the Caspian Sea at dusk',
    visualVariant: 'photo'
  },
  'dubai-travel-guide-for-pakistani-families': {
    imageUrl: '/src/assets/images/dest_dubai_skyline_1796317773270.jpg',
    imageAlt: 'Dubai Marina illuminated waterfront skyline at dusk',
    visualVariant: 'photo'
  },
  'turkey-travel-guide-for-pakistani-travelers': {
    imageUrl: '/src/assets/images/dest_istanbul_bosphorus_1796317773354.jpg',
    imageAlt: 'Golden hour sunset view over Istanbul Bosphorus and Ottoman domes',
    visualVariant: 'photo'
  }
};

const VISA_COUNTRY_MEDIA: Record<string, MediaAssetRef> = {
  'saudi-arabia': {
    imageUrl: '/src/assets/images/dest_makkah_haram_1796317771593.jpg',
    imageAlt: 'Masjid al-Haram in Makkah Saudi Arabia',
    visualVariant: 'photo'
  },
  'united-arabia-emirates': {
    imageUrl: '/src/assets/images/dest_dubai_skyline_1796317773270.jpg',
    imageAlt: 'Dubai waterfront skyline in the United Arab Emirates',
    visualVariant: 'photo'
  },
  turkey: {
    imageUrl: '/src/assets/images/dest_istanbul_bosphorus_1796317773354.jpg',
    imageAlt: 'Istanbul Bosphorus skyline in Turkey',
    visualVariant: 'photo'
  },
  malaysia: {
    imageUrl: '/src/assets/images/dest_malaysia_kuala_lumpur_1796384285943.jpg',
    imageAlt: 'Kuala Lumpur Petronas Twin Towers skyline in Malaysia',
    visualVariant: 'photo'
  },
  thailand: {
    imageUrl: '/src/assets/images/dest_thailand_andaman_bay_1796384286108.jpg',
    imageAlt: 'Krabi emerald bay and limestone cliffs in Thailand',
    visualVariant: 'photo'
  },
  azerbaijan: {
    imageUrl: '/src/assets/images/dest_azerbaijan_baku_skyline_1796384287275.jpg',
    imageAlt: 'Baku Old City and Flame Towers in Azerbaijan',
    visualVariant: 'photo'
  },
  'europe-schengen': {
    imageAlt: 'Classical European architectural skyline motif for Schengen visa travel',
    visualVariant: 'continental-grand'
  }
};

export function getArticleMedia(slug: string, category: string, title: string): MediaAssetRef {
  if (ARTICLE_MEDIA[slug]) {
    return ARTICLE_MEDIA[slug];
  }
  if (category.toLowerCase().includes('umrah')) {
    return {
      imageUrl: '/src/assets/images/dest_makkah_haram_1796317771593.jpg',
      imageAlt: `${title} – Umrah travel guide by MJ Travel & Tours`,
      visualVariant: 'photo'
    };
  }
  if (category.toLowerCase().includes('pakistan')) {
    return {
      imageUrl: '/src/assets/images/hero_hunza_peaks_1796317770782.jpg',
      imageAlt: `${title} – Northern Pakistan travel guide by MJ Travel & Tours`,
      visualVariant: 'photo'
    };
  }
  return {
    imageUrl: '/src/assets/images/dest_istanbul_bosphorus_1796317773354.jpg',
    imageAlt: `${title} – International travel guide by MJ Travel & Tours`,
    visualVariant: 'photo'
  };
}

export function getVisaCountryMedia(slug: string, countryName: string): MediaAssetRef {
  if (VISA_COUNTRY_MEDIA[slug]) {
    return VISA_COUNTRY_MEDIA[slug];
  }
  return {
    imageAlt: `${countryName} travel and visa guidance by MJ Travel & Tours`,
    visualVariant: 'continental-grand'
  };
}

export function getPackageMedia(pkg: TourPackage, destinations: Destination[]): MediaAssetRef {
  const matched = destinations.find((d) => d.slug === pkg.destinationSlug);
  if (matched) {
    return {
      imageUrl: matched.imageUrl,
      imageAlt: matched.imageAlt,
      visualVariant: matched.visualVariant
    };
  }

  if (pkg.category === 'umrah') {
    const useMadinah = pkg.slug.includes('premium') || pkg.slug.includes('family');
    return useMadinah
      ? {
          imageUrl: '/src/assets/images/dest_madinah_nabawi_1796317772137.jpg',
          imageAlt: 'Al-Masjid an-Nabawi courtyard in Madinah at dawn',
          visualVariant: 'photo'
        }
      : {
          imageUrl: '/src/assets/images/dest_makkah_haram_1796317771593.jpg',
          imageAlt: 'Masjid al-Haram in Makkah illuminated at twilight',
          visualVariant: 'photo'
        };
  }

  return {
    imageAlt: `${pkg.destinationName} tour itinerary by MJ Travel & Tours`,
    visualVariant: 'alpine-lake'
  };
}
