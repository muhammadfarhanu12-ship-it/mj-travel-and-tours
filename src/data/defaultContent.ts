import type { SiteContent } from '../types/travel.ts';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_hunza_peaks_1796317770782.jpg';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  updatedAt: '2026-12-03',
  companyInfo: {
    brandName: 'MJ Travel & Tours',
    domain: 'https://mjtravelandtours.com',
    headline: 'Your Journey. Our Passion.',
    introduction:
      'MJ Travel & Tours offers domestic tour planning across Pakistan, Umrah travel assistance, international holiday packages, and general visa information services for travelers across Pakistan and overseas Pakistani families.',
    mission:
      'To provide transparent, well-researched itinerary planning and responsive customer coordination across Pakistan domestic tourism, Umrah travel, international holidays, and visa preparation.',
    vision:
      'To earn long-term traveler trust through honest quotation practices, accurate destination guidance, and dependable pre-departure support.',
    customerApproach:
      'Every itinerary is prepared around verified travel dates, departure city logistics (Islamabad, Rawalpindi, Lahore, Karachi, Peshawar, or Faisalabad), and group comfort—without invented pricing, unconfirmed hotel claims, or misleading guarantees.',
    servicesOverview: [
      'Customized domestic tours across Northern Pakistan (Hunza, Skardu, Gilgit, Naran Kaghan, Swat, Murree, Neelum Valley, Fairy Meadows)',
      'Umrah travel coordination across Economy, Standard, Premium, Family, and Customized tiers',
      'International holiday packages across UAE, Türkiye, Malaysia, Thailand, Azerbaijan, Saudi Arabia, Maldives, and Europe',
      'Country-wise visa checklists and guidance referencing official embassy and immigration portals'
    ],
    whyChooseUs: [
      {
        title: 'Personalized Travel Planning',
        description:
          'Itineraries shaped around your departure city, travel dates, group size, and preferred accommodation standard.'
      },
      {
        title: 'Domestic & International Reach',
        description:
          'Coordinated travel options covering Pakistan mountain valleys alongside Middle Eastern, Asian, and European destinations.'
      },
      {
        title: 'Dedicated Umrah Assistance',
        description:
          'Respectful coordination for Makkah and Madinah stays, ground transfers, and visa documentation guidance.'
      },
      {
        title: 'Official-Source Visa Guidance',
        description:
          'Document checklists and process overviews citing official government and embassy portals without false approval guarantees.'
      },
      {
        title: 'Responsive Customer Support',
        description:
          'Direct inquiry handling with reference tracking so families and individual travelers stay informed at every step.'
      },
      {
        title: 'Transparent Quotation Process',
        description:
          'Live quotes prepared against verified flight and hotel availability rather than outdated placeholder rates.'
      }
    ],
    teamConsultants: [
      {
        name: 'MJ Travel & Tours Editorial & Planning Desk',
        role: 'Itinerary & Destination Research Team',
        focusArea: 'Northern Pakistan Routes, Umrah Logistics & Visa Documentation',
        bio: 'Maintains seasonal road-access notes, accommodation standards, and official embassy portal references across all travel guides.'
      }
    ],
    serviceCitiesPakistan: ['Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar', 'Faisalabad'],
    whatsappNumber: '',
    contactPhone: '',
    contactEmail: '',
    officeAddress: '',
    businessHours: '',
    socialLinks: {
      facebook: '',
      instagram: '',
      linkedin: ''
    },
    privacyUpdatedAt: '2026-12-03',
    termsUpdatedAt: '2026-12-03',
    bookingPolicyUpdatedAt: '2026-12-03'
  },
  destinations: [
    {
      id: 'dest-hunza',
      slug: 'hunza-tour-packages',
      name: 'Hunza Valley',
      country: 'Pakistan',
      regionLabel: 'Gilgit-Baltistan',
      category: 'domestic',
      popular: true,
      tagline: 'Karakoram peaks, Baltit & Altit Forts, Attabad Lake, and Passu Cones',
      seoTitle: 'Hunza Tour Packages & Travel Guide | MJ Travel & Tours',
      seoDescription:
        'Plan customized Hunza tour packages from Islamabad, Lahore, or Karachi. Explore Rakaposhi, Karimabad, Attabad Lake, Passu Cones, and seasonal route guidance.',
      description:
        'Hunza Valley in Gilgit-Baltistan is one of Pakistan’s most celebrated mountain destinations, combining views of Rakaposhi and Ultar Sar with centuries-old heritage forts and turquoise glacial waters along the Karakoram Highway.',
      locationAndAccess:
        'Located in northern Gilgit-Baltistan along the Karakoram Highway (N-35), roughly 600 km north of Islamabad. Travelers reach Hunza either by road (via Hazara Motorway and Babusar Pass in summer or Besham year-round) or by flying from Islamabad to Gilgit Airport followed by a 2-hour scenic drive.',
      bestTravelSeason: 'April to May (spring apricot blossoms) and June to October (summer & golden autumn foliage)',
      recommendedDuration: '5 to 7 Days (Customizable)',
      travelRoutes: [
        'Islamabad → Hazara Motorway → Naran → Babusar Top → Chilas → Gilgit → Karimabad (Summer route, typically June–October)',
        'Islamabad → Hazara Motorway → Besham → Dasu → Chilas → Gilgit → Karimabad (All-weather Karakoram Highway route)',
        'Islamabad International Airport → Gilgit Airport (1-hour flight, weather dependent) → 2-hour road transfer to Hunza'
      ],
      highlights: [
        'Rakaposhi Viewpoint at Ghulmet along the Karakoram Highway',
        'Baltit Fort and Altit Heritage Village in Karimabad',
        'Duikar (Eagle’s Nest) sunrise and sunset panorama',
        'Attabad Lake boating, Hussaini Suspension Bridge, and Passu Cones',
        'Khunjerab Pass high-altitude border excursion (seasonal access)'
      ],
      accommodationConsiderations:
        'Karimabad and Duikar offer mountain lodges, boutique guest houses, and family hotels; Gulmit and Passu provide quieter Upper Hunza views. Peak summer (June–August) and autumn (October) fill early, so advance booking is advised.',
      familyTravelInfo:
        'Well suited for families and elders when paced with an overnight break in Naran or Besham, or by pairing Gilgit flights with private SUV/van transfers.',
      budgetGuidance:
        'Trip costs vary significantly based on departure city (road vs. Gilgit airfare), season, private vehicle vs. group sharing, and hotel category. Request a live quote for exact current rates.',
      travelNotes: [
        'Carry layered warm jackets year-round, especially for Eagle’s Nest and Khunjerab Pass.',
        'Mobile data works well in Karimabad (SCOM is the most reliable network across Gilgit-Baltistan).'
      ],
      itinerary: [
        {
          day: 'Day 1',
          title: 'Departure & Scenic Drive North',
          summary: 'Depart Islamabad/Lahore via Hazara Motorway toward Naran or Besham for an overnight mountain rest.'
        },
        {
          day: 'Day 2',
          title: 'Karakoram Highway to Karimabad',
          summary: 'Cross Babusar Pass (seasonal) or follow the Indus gorge past Rakaposhi Viewpoint into Hunza.'
        },
        {
          day: 'Day 3',
          title: 'Baltit Fort, Altit Fort & Duikar',
          summary: 'Explore historic stone forts, Karimabad bazaar, and sunset views from Duikar.'
        },
        {
          day: 'Day 4',
          title: 'Attabad Lake, Hussaini & Passu',
          summary: 'Drive through Upper Hunza to Attabad Lake, Passu Cones, and optional Khunjerab Pass excursion.'
        },
        {
          day: 'Day 5–6',
          title: 'Return Journey',
          summary: 'Scenic return toward Gilgit/Chilas and onward arrival back to your departure city.'
        }
      ],
      faqs: [
        {
          question: 'What is the best time to visit Hunza Valley?',
          answer:
            'April–May offers spring blossoms, June–August brings pleasant summer weather and open Babusar/Khunjerab passes, and October showcases Hunza’s iconic golden autumn foliage.'
        },
        {
          question: 'How many days are ideal for a Hunza tour from Islamabad?',
          answer:
            'By road, 5 to 7 days provides comfortable pacing without rushing; travelers flying to Gilgit can cover core Hunza sights in 4 to 5 days.'
        }
      ],
      relatedSlugs: ['skardu-tour-packages', 'gilgit-tour-packages', 'fairy-meadows-tour-packages'],
      imageUrl: '/src/assets/images/hero_hunza_peaks_1796317770782.jpg',
      imageAlt: 'Hunza Valley autumn orchards and snow-capped Karakoram peaks at golden hour',
      visualVariant: 'photo'
    },
    {
      id: 'dest-skardu',
      slug: 'skardu-tour-packages',
      name: 'Skardu & Baltistan',
      country: 'Pakistan',
      regionLabel: 'Baltistan, Gilgit-Baltistan',
      category: 'domestic',
      popular: true,
      tagline: 'Upper Kachura Lake, Katpana Cold Desert, Shigar Fort, and Deosai Plains',
      seoTitle: 'Skardu Tour Packages & Baltistan Itinerary | MJ Travel & Tours',
      seoDescription:
        'Book customized Skardu tour packages by air or road. Visit Upper Kachura Lake, Shangrila, Shigar Fort, Katpana Desert, and Deosai National Park.',
      description:
        'Skardu sits in a wide river basin surrounded by jagged Karakoram granite peaks, offering mirror-still alpine lakes, historic Tibetan-influenced forts, cold sand dunes, and summer access to the Deosai Plateau.',
      locationAndAccess:
        'Located in Baltistan along the Indus River, Skardu can be reached via direct domestic flights from Islamabad (Skardu Airport, weather dependent) or by road via the Juglot–Skardu Highway (S-1).',
      bestTravelSeason: 'May to October (Deosai Plateau roads generally open July to September)',
      recommendedDuration: '5 to 6 Days (Customizable)',
      travelRoutes: [
        'Islamabad International Airport → Skardu Airport (approx. 1-hour flight, subject to mountain weather)',
        'Islamabad → Naran / Besham → Chilas → Juglot → Skardu Road (S-1) with overnight stop in Chilas or Naran'
      ],
      highlights: [
        'Upper Kachura Lake and Lower Kachura (Shangrila) lakeside',
        'Shigar Valley, Amburiq Mosque, and Shigar Fort heritage complex',
        'Katpana Cold Desert dunes against snow-dusted peaks',
        'Satpara Lake and Deosai National Park (Sheosar Lake, seasonal)',
        'Manthoka Waterfall and Khaplu Palace day excursion'
      ],
      accommodationConsiderations:
        'Options range from lakeside cottages near Kachura and heritage stays in Shigar/Khaplu to central Skardu city hotels convenient for flights.',
      familyTravelInfo:
        'Flying into Skardu makes Baltistan accessible for families with young children and elders, avoiding long mountain road hours.',
      budgetGuidance:
        'Total cost depends heavily on return airfare vs. overland vehicle selection, 4x4 jeep requirements for Deosai or Basho, and accommodation tier.',
      travelNotes: [
        'Mountain flights into Skardu can be rescheduled due to cloud cover; keep one buffer day in your schedule.',
        'Deosai National Park sits above 4,000 meters—pack windproof layers and sun protection.'
      ],
      itinerary: [
        {
          day: 'Day 1',
          title: 'Arrival in Skardu',
          summary: 'Arrive via Skardu flight or S-1 road corridor and settle into your Kachura or Skardu hotel.'
        },
        {
          day: 'Day 2',
          title: 'Upper Kachura & Soq Valley',
          summary: 'Walk along emerald Upper Kachura Lake and explore peaceful pine trails in Soq Valley.'
        },
        {
          day: 'Day 3',
          title: 'Shigar Valley & Katpana Cold Desert',
          summary: 'Visit Shigar Fort and watch late-afternoon light across Katpana’s high-altitude sand dunes.'
        },
        {
          day: 'Day 4',
          title: 'Deosai Plains or Manthoka Waterfall',
          summary: '4x4 excursion across Deosai National Park to Sheosar Lake (summer) or Kharmang/Khaplu.'
        },
        {
          day: 'Day 5',
          title: 'Departure',
          summary: 'Morning leisure and airport or road departure.'
        }
      ],
      faqs: [
        {
          question: 'How many days are required for a Skardu tour?',
          answer:
            'Plan 5 days if flying into Skardu (allowing time for Kachura, Shigar, Katpana, and Deosai/Khaplu) or 6 to 7 days if traveling by road from Islamabad.'
        },
        {
          question: 'When is Deosai National Park open?',
          answer:
            'Deosai typically opens between early July and late September after winter snow clearance; outside those months, itineraries substitute Manthoka Waterfall, Khaplu, or Basho.'
        }
      ],
      relatedSlugs: ['hunza-tour-packages', 'gilgit-tour-packages', 'fairy-meadows-tour-packages'],
      imageUrl: '/src/assets/images/dest_skardu_lake_1796317770848.jpg',
      imageAlt: 'Upper Kachura emerald alpine lake reflecting Karakoram mountains in Skardu Pakistan',
      visualVariant: 'photo'
    },
    {
      id: 'dest-naran',
      slug: 'naran-kaghan-tour-packages',
      name: 'Naran & Kaghan',
      country: 'Pakistan',
      regionLabel: 'Mansehra, Khyber Pakhtunkhwa',
      category: 'domestic',
      popular: true,
      tagline: 'Lake Saif-ul-Malook, Shogran meadows, Kunhar River, and Babusar Top',
      seoTitle: 'Naran Kaghan Tour Packages & Shogran Guide | MJ Travel & Tours',
      seoDescription:
        'Explore Naran Kaghan tour packages from Islamabad and Lahore. Discover Lake Saif-ul-Malook, Shogran, Siri Paye, Lulusar Lake, and Babusar Top.',
      description:
        'Stretching along the roaring Kunhar River in Khyber Pakhtunkhwa, Naran and Kaghan form Pakistan’s classic summer family valley, pairing accessible motorway travel with glacial lakes and high alpine passes.',
      locationAndAccess:
        'Located in upper Mansehra District, roughly 5 to 6 hours by road from Islamabad via the Hazara Motorway (E-35) and Balakot.',
      bestTravelSeason: 'May to September (snow closes Naran and Babusar Top during winter)',
      recommendedDuration: '3 to 4 Days (Customizable)',
      travelRoutes: [
        'Islamabad → Hazara Motorway → Mansehra → Balakot → Kiwai (Shogran turnoff) → Kaghan → Naran',
        'Naran → Batakundi → Jhalkhad → Lulusar Lake → Babusar Top (seasonal day excursion)'
      ],
      highlights: [
        'Lake Saif-ul-Malook 4x4 jeep excursion above Naran',
        'Shogran pine plateau and Siri Paye alpine meadows',
        'Lulusar Lake and Babusar Top mountain pass',
        'Kunhar River trout dining and family walks'
      ],
      accommodationConsiderations:
        'Hotels cluster along Naran main bazaar and quieter riverside plots toward Batakundi; Shogran offers peaceful hillside lodges.',
      familyTravelInfo:
        'One of the easiest northern destinations for families from Islamabad, Rawalpindi, and Lahore due to motorway access.',
      budgetGuidance:
        'Depends on weekend vs. weekday demand, private vehicle type, hotel standard, and optional 4x4 jeep hire for Saif-ul-Malook and Siri Paye.',
      travelNotes: [
        'Confirm road clearance status in late spring (May) and early autumn (October) before finalizing plans.',
        'Book weekdays outside peak Eid/school holidays for quieter mountain roads.'
      ],
      itinerary: [
        {
          day: 'Day 1',
          title: 'Islamabad to Shogran / Naran',
          summary: 'Drive via Hazara Motorway and Balakot to Shogran meadows or riverside Naran.'
        },
        {
          day: 'Day 2',
          title: 'Lake Saif-ul-Malook',
          summary: 'Morning 4x4 jeep ascent to Lake Saif-ul-Malook followed by Kunhar riverside leisure.'
        },
        {
          day: 'Day 3',
          title: 'Lulusar Lake & Babusar Top',
          summary: 'Scenic drive up the Kaghan valley past Batakundi and Lulusar Lake to Babusar Top.'
        },
        {
          day: 'Day 4',
          title: 'Return Home',
          summary: 'Morning departure south via Balakot and Hazara Motorway.'
        }
      ],
      faqs: [
        {
          question: 'When does Naran Kaghan open for tourists?',
          answer:
            'Naran valley typically reopens in late April or May after snow clearance, while Babusar Top usually opens from June through October depending on snowfall.'
        }
      ],
      relatedSlugs: ['neelum-valley-tour-packages', 'swat-tour-packages', 'hunza-tour-packages'],
      imageUrl: '/src/assets/images/dest_naran_saiful_malook_1796384285106.jpg',
      imageAlt: 'Crystal turquoise Lake Saif-ul-Malook surrounded by snow-dusted peaks in Naran Kaghan Pakistan',
      visualVariant: 'photo'
    },
    {
      id: 'dest-swat',
      slug: 'swat-tour-packages',
      name: 'Swat & Kalam',
      country: 'Pakistan',
      regionLabel: 'Malakand Division, Khyber Pakhtunkhwa',
      category: 'domestic',
      popular: true,
      tagline: 'Malam Jabba slopes, Kalam cedar forests, and Mahodand glacial lake',
      seoTitle: 'Swat & Kalam Tour Packages – Malam Jabba & Mahodand | MJ Travel & Tours',
      seoDescription:
        'Plan Swat and Kalam tour packages via Swat Expressway. Visit Malam Jabba, Bahrain, Usho Forest, and Mahodand Lake for family or honeymoon trips.',
      description:
        'Often praised for its lush riverbanks and dense deodar forests, Swat combines easy Swat Expressway travel with Malam Jabba’s alpine ridge and Upper Swat’s scenic Kalam and Mahodand Valley.',
      locationAndAccess:
        'Approximately 3.5 hours from Islamabad to Mingora via the M-1 and Swat Expressway (M-16), plus 2–3 hours onward to Kalam.',
      bestTravelSeason: 'April to October for Kalam and Mahodand Lake; December to February for Malam Jabba snow',
      recommendedDuration: '3 to 5 Days (Customizable)',
      travelRoutes: [
        'Islamabad → M-1 Motorway → Swat Expressway (Chakdara) → Mingora → Malam Jabba / Bahrain → Kalam',
        'Kalam → Usho Forest → Matiltan → Mahodand Lake (4x4 jeep track)'
      ],
      highlights: [
        'Malam Jabba hill resort chairlift and scenic ridge',
        'Swat River drive through Madyan and Bahrain',
        'Kalam cedar forests and Usho valley glacier viewpoints',
        'Mahodand Lake boating and alpine meadows'
      ],
      accommodationConsiderations:
        'Malam Jabba features hillside resorts; Fizagat and Kalam offer riverfront family hotels and cottages.',
      familyTravelInfo:
        'Expressway connectivity makes Swat very comfortable for weekend family escapes and honeymooners.',
      budgetGuidance:
        'Pricing varies by vehicle size, seasonal hotel rates in Malam Jabba/Kalam, and 4x4 jeep rental for Mahodand.',
      travelNotes: [
        'Mahodand Lake track requires local 4x4 jeeps and closes in winter snow.',
        'Carry modest, comfortable walking shoes for forest trails.'
      ],
      itinerary: [
        {
          day: 'Day 1',
          title: 'Swat Expressway to Malam Jabba',
          summary: 'Travel via Swat Expressway to Mingora and ascend to Malam Jabba ridge.'
        },
        {
          day: 'Day 2',
          title: 'Bahrain to Kalam Valley',
          summary: 'Follow the Swat River past Madyan and Bahrain into cool Kalam forest.'
        },
        {
          day: 'Day 3',
          title: 'Usho Forest & Mahodand Lake',
          summary: 'Full-day 4x4 trip past Usho glaciers to Mahodand Lake.'
        },
        {
          day: 'Day 4',
          title: 'Return Journey',
          summary: 'Morning leisure in Kalam and return via Swat Expressway.'
        }
      ],
      faqs: [
        {
          question: 'Is Swat open in winter?',
          answer:
            'Mingora and Malam Jabba remain accessible year-round and attract winter snow visitors, though Mahodand Lake in upper Kalam closes during heavy snow.'
        }
      ],
      relatedSlugs: ['murree-tour-packages', 'naran-kaghan-tour-packages', 'neelum-valley-tour-packages'],
      imageUrl: '/src/assets/images/dest_swat_kalam_valley_1796384285027.jpg',
      imageAlt: 'Lush green cedar pine forest and alpine river in Kalam Valley Swat Pakistan',
      visualVariant: 'photo'
    },
    {
      id: 'dest-murree',
      slug: 'murree-tour-packages',
      name: 'Murree & Galiyat',
      country: 'Pakistan',
      regionLabel: 'Rawalpindi & Abbottabad Districts',
      category: 'domestic',
      popular: true,
      tagline: 'Nathia Gali pine trails, Ayubia Pipeline Track, and Bhurban retreats',
      seoTitle: 'Murree & Galiyat Family Tour Packages | MJ Travel & Tours',
      seoDescription:
        'Book comfortable Murree, Bhurban, Ayubia, and Nathia Gali family tour packages just hours from Islamabad.',
      description:
        'Just northeast of Islamabad, Murree and the adjoining Galiyat hill stations—Bhurban, Ayubia, Dunga Gali, and Nathia Gali—offer cool pine-shaded trails in summer and accessible winter snowfall.',
      locationAndAccess:
        'Approximately 1.5 to 2.5 hours by road from Islamabad via the Murree Expressway (N-75).',
      bestTravelSeason: 'Year-round (May–September cool weather; December–February snow season)',
      recommendedDuration: '2 to 3 Days (Customizable)',
      travelRoutes: [
        'Islamabad → Murree Expressway → Bhurban / Jhika Gali → Ayubia → Dunga Gali → Nathia Gali'
      ],
      highlights: [
        'Ayubia National Park and historic Pipeline Walk',
        'Nathia Gali forest trails and Mukshpuri / Miranjani hikes',
        'Patriata (New Murree) forested ridge viewpoints',
        'Bhurban scenic hillside retreats'
      ],
      accommodationConsiderations:
        'Bhurban and Nathia Gali provide quieter family resorts compared to busy Mall Road Murree.',
      familyTravelInfo:
        'Ideal short break for elders and families with toddlers due to short driving distance from Islamabad.',
      budgetGuidance:
        'Weekday stays offer much stronger value than peak summer or winter snowfall weekends.',
      travelNotes: [
        'During active snowfall, confirm tire chains and local traffic advisories before ascending toward Nathia Gali.'
      ],
      itinerary: [
        {
          day: 'Day 1',
          title: 'Drive to Galiyat',
          summary: 'Depart Islamabad via Murree Expressway and check in at Bhurban or Nathia Gali.'
        },
        {
          day: 'Day 2',
          title: 'Ayubia Pipeline Track & Nathia Gali',
          summary: 'Morning cedar forest walk from Dunga Gali to Ayubia and afternoon mountain dining.'
        },
        {
          day: 'Day 3',
          title: 'Return to Islamabad',
          summary: 'Relaxed breakfast before returning down the expressway.'
        }
      ],
      faqs: [
        {
          question: 'Which area is better for families: Murree Mall Road or Nathia Gali?',
          answer:
            'Families seeking peaceful pine scenery and forest walks generally prefer Nathia Gali or Bhurban over crowded central Mall Road.'
        }
      ],
      relatedSlugs: ['swat-tour-packages', 'naran-kaghan-tour-packages', 'neelum-valley-tour-packages'],
      imageUrl: '/src/assets/images/dest_murree_galiyat_hills_1796384284935.jpg',
      imageAlt: 'Misty pine-covered mountain ridges in Murree and Galiyat hill station at sunrise',
      visualVariant: 'photo'
    },
    {
      id: 'dest-gilgit',
      slug: 'gilgit-tour-packages',
      name: 'Gilgit & Nagar',
      country: 'Pakistan',
      regionLabel: 'Gilgit-Baltistan',
      category: 'domestic',
      popular: false,
      tagline: 'Naltar Valley lakes, Hopper Glacier, Rakaposhi Base, and Indus confluence',
      seoTitle: 'Gilgit & Naltar Valley Tour Packages | MJ Travel & Tours',
      seoDescription:
        'Explore Gilgit, Naltar Valley colorful lakes, Rakaposhi Base Camp, and Nagar Hopper Glacier with customized MJ Travel & Tours itineraries.',
      description:
        'Serving as the central crossroads of Gilgit-Baltistan, Gilgit and neighboring Nagar Valley connect travelers to emerald Naltar lakes, Kargah Buddha rock carving, the junction of three mountain ranges, and Hopper Glacier.',
      locationAndAccess:
        'Accessible by 1-hour flights from Islamabad to Gilgit Airport or via the Karakoram Highway from Besham or Babusar Pass.',
      bestTravelSeason: 'April to October',
      recommendedDuration: '4 to 6 Days (Customizable)',
      travelRoutes: [
        'Islamabad → Gilgit Airport (air) → Naltar Valley (4x4) → Nagar / Hopper Glacier',
        'Karakoram Highway via Juglot (junction point of Karakoram, Himalaya & Hindu Kush)'
      ],
      highlights: [
        'Naltar Valley Bashkiri emerald lakes and pine forests',
        'Junction point of three great mountain ranges near Juglot',
        'Kargah Buddha archaeological relief',
        'Nagar Valley and Hopper Glacier viewpoint'
      ],
      accommodationConsiderations:
        'Gilgit city offers reliable business and family hotels convenient for early flights and onward Hunza/Skardu transfers.',
      familyTravelInfo:
        'Gilgit airport access makes it a practical base for combining Naltar Valley and Hunza without arduous road travel.',
      budgetGuidance:
        'Depends on airfare vs. road transport and 4x4 jeep allocation required for Naltar Valley.',
      travelNotes: ['Naltar Valley road climbs steeply and requires experienced 4x4 drivers.'],
      itinerary: [
        {
          day: 'Day 1',
          title: 'Arrival in Gilgit',
          summary: 'Arrive via flight or Karakoram Highway; visit Kargah Buddha and riverside bazaar.'
        },
        {
          day: 'Day 2',
          title: 'Naltar Valley & Lakes',
          summary: 'Full-day 4x4 excursion to Naltar’s pine forests and alpine lakes.'
        },
        {
          day: 'Day 3',
          title: 'Nagar & Hopper Glacier',
          summary: 'Drive north toward Rakaposhi and cross into Nagar Valley for glacier views.'
        },
        {
          day: 'Day 4',
          title: 'Onward to Hunza or Departure',
          summary: 'Connect onward to Hunza/Skardu or return via Gilgit Airport.'
        }
      ],
      faqs: [
        {
          question: 'Can Gilgit be combined with Hunza or Skardu?',
          answer:
            'Yes. Gilgit sits right between Hunza (2 hours north) and the Skardu S-1 road junction, making multi-valley itineraries easy.'
        }
      ],
      relatedSlugs: ['hunza-tour-packages', 'skardu-tour-packages', 'fairy-meadows-tour-packages'],
      imageAlt: 'Karakoram mountain valley illustration for Gilgit and Naltar',
      visualVariant: 'alpine-lake'
    },
    {
      id: 'dest-neelum',
      slug: 'neelum-valley-tour-packages',
      name: 'Neelum Valley',
      country: 'Pakistan',
      regionLabel: 'Azad Jammu & Kashmir',
      category: 'domestic',
      popular: false,
      tagline: 'Keran riverside, Sharda University ruins, Arang Kel, and Taobat meadows',
      seoTitle: 'Neelum Valley Kashmir Tour Packages – Sharda & Arang Kel | MJ Travel & Tours',
      seoDescription:
        'Plan Neelum Valley Azad Kashmir tours to Keran, Sharda, Kel, Arang Kel, and Taobat with family transport and seasonal guidance.',
      description:
        'Winding alongside the turquoise Neelum River in Azad Kashmir, Neelum Valley offers cedar-covered slopes, riverside villages at Keran, ancient Sharda ruins, hilltop meadows of Arang Kel, and tranquil Taobat.',
      locationAndAccess:
        'Accessed via Muzaffarabad (about 3.5 hours from Islamabad), continuing northeast along the Neelum Valley Road.',
      bestTravelSeason: 'April to October (Upper Kel and Taobat often close in winter snow)',
      recommendedDuration: '3 to 5 Days (Customizable)',
      travelRoutes: [
        'Islamabad → Murree Expressway / Kohala → Muzaffarabad → Athmuqam → Keran → Sharda → Kel (Arang Kel) → Taobat'
      ],
      highlights: [
        'Dhani Waterfall and Kutton Jagran valley',
        'Keran riverside viewpoints',
        'Historic Sharda Peeth archaeological site',
        'Kel cable car / chairlift and hike up to Arang Kel meadow',
        'Taobat wooden chalets and quiet river bends (seasonal)'
      ],
      accommodationConsiderations:
        'Keran and Sharda provide accessible family guest houses; Kel and Arang Kel offer simple scenic mountain lodges.',
      familyTravelInfo:
        'Reaching Arang Kel involves a chairlift and a 30–45 minute uphill walk; elders or young children may prefer relaxing at Keran and Sharda.',
      budgetGuidance:
        'Depends on whether your route stops at Keran/Sharda or adds 4x4 jeeps from Sharda to Kel and Taobat.',
      travelNotes: [
        'Carry original CNIC (and passport for foreign visitors, as Azad Kashmir permits may apply to non-Pakistani nationals).'
      ],
      itinerary: [
        {
          day: 'Day 1',
          title: 'Islamabad to Keran',
          summary: 'Drive via Muzaffarabad and Dhani Waterfall to riverside Keran.'
        },
        {
          day: 'Day 2',
          title: 'Sharda & Transfer to Kel',
          summary: 'Explore Sharda and take a 4x4 jeep onward to Kel, ascending to Arang Kel.'
        },
        {
          day: 'Day 3',
          title: 'Arang Kel or Taobat',
          summary: 'Morning meadow views or full-day 4x4 excursion to Taobat.'
        },
        {
          day: 'Day 4',
          title: 'Return via Muzaffarabad',
          summary: 'Drive south through Muzaffarabad back to Islamabad.'
        }
      ],
      faqs: [
        {
          question: 'Do foreign passport holders need permission for Neelum Valley?',
          answer:
            'Foreign nationals should verify current Azad Kashmir travel NOC rules well in advance; Pakistani citizens travel with valid CNIC.'
        }
      ],
      relatedSlugs: ['naran-kaghan-tour-packages', 'murree-tour-packages', 'swat-tour-packages'],
      imageAlt: 'Emerald river valley graphic for Neelum Valley Azad Kashmir',
      visualVariant: 'emerald-valley'
    },
    {
      id: 'dest-fairy-meadows',
      slug: 'fairy-meadows-tour-packages',
      name: 'Fairy Meadows',
      country: 'Pakistan',
      regionLabel: 'Diamer District, Gilgit-Baltistan',
      category: 'domestic',
      popular: false,
      tagline: 'Nanga Parbat Raikot Face, alpine pine meadows, and Beyal Camp trek',
      seoTitle: 'Fairy Meadows Tour Packages & Nanga Parbat Trek | MJ Travel & Tours',
      seoDescription:
        'Plan guided Fairy Meadows tour packages from Islamabad. Includes Raikot Bridge 4x4 jeep coordination, trek guidance, and wooden hut stays facing Nanga Parbat.',
      description:
        'Perched at roughly 3,300 meters directly beneath the towering Raikot Face of Nanga Parbat (8,126 m), Fairy Meadows rewards adventurous travelers with pine-framed meadows and close-up views of the world’s ninth-highest peak.',
      locationAndAccess:
        'Reached via Raikot Bridge on the Karakoram Highway, followed by a specialized local 4x4 mountain jeep track to Tattu village and a 2.5 to 4 hour uphill trek.',
      bestTravelSeason: 'May to September (winter snow closes the jeep track and camp)',
      recommendedDuration: '4 to 5 Days (Customizable)',
      travelRoutes: [
        'Islamabad → Naran / Besham → Chilas → Raikot Bridge → Local 4x4 Jeep to Tattu → Guided Trek to Fairy Meadows'
      ],
      highlights: [
        'Unobstructed views of Nanga Parbat Raikot Face',
        'Thrilling Raikot–Tattu mountain jeep ride',
        'Pine meadow huts and starry alpine nights',
        'Optional day hike to Beyal Camp and Nanga Parbat Viewpoint'
      ],
      accommodationConsiderations:
        'Accommodations at Fairy Meadows consist of rustic wooden cottages and alpine camps rather than city-style hotels.',
      familyTravelInfo:
        'Due to the steep jeep track and multi-hour uphill trek (or horse/porter hire), Fairy Meadows is best suited for physically active travelers rather than elderly guests or infants.',
      budgetGuidance:
        'Quoted based on group size, private transport to Raikot Bridge, mandatory local jeep tariff, and wooden cabin tier.',
      travelNotes: [
        'Pack sturdy trekking shoes, headlamp, rain shell, and warm fleece layers for cold nights even in July.'
      ],
      itinerary: [
        {
          day: 'Day 1',
          title: 'Islamabad to Chilas / Naran',
          summary: 'Travel north with an overnight rest before reaching Raikot Bridge.'
        },
        {
          day: 'Day 2',
          title: 'Raikot Jeep & Trek to Fairy Meadows',
          summary: 'Board local 4x4 jeep to Tattu and trek upward through pine trails to Nanga Parbat base.'
        },
        {
          day: 'Day 3',
          title: 'Beyal Camp Day Hike',
          summary: 'Morning walk through birch forests to Beyal Camp for closer glacier views.'
        },
        {
          day: 'Day 4–5',
          title: 'Descend & Return Home',
          summary: 'Morning trek down to Tattu, jeep to Raikot Bridge, and return drive.'
        }
      ],
      faqs: [
        {
          question: 'How difficult is the trek to Fairy Meadows?',
          answer:
            'The walk from Tattu takes most visitors 2.5 to 4 hours at a steady pace; horses and porters can be arranged locally at Tattu for luggage or riding assistance.'
        }
      ],
      relatedSlugs: ['hunza-tour-packages', 'gilgit-tour-packages', 'skardu-tour-packages'],
      imageAlt: 'High alpine peak artwork representing Fairy Meadows and Nanga Parbat',
      visualVariant: 'pine-ridge'
    },
    {
      id: 'dest-makkah',
      slug: 'makkah',
      name: 'Makkah',
      country: 'Saudi Arabia',
      regionLabel: 'Makkah Province',
      category: 'umrah',
      popular: true,
      tagline: 'Masjid al-Haram hospitality and dedicated pilgrim guidance',
      seoTitle: 'Makkah Umrah Stays & Coordination | MJ Travel & Tours',
      seoDescription:
        'Respectful Makkah Umrah accommodation and ground transfer planning for travelers from Pakistan.',
      description:
        'Thoughtfully arranged stays and ground transfers in Makkah al-Mukarramah designed around prayer convenience, family comfort, and clear pre-departure planning.',
      locationAndAccess:
        'Connected via King Abdulaziz International Airport (Jeddah) and the Haramain High-Speed Railway.',
      bestTravelSeason: 'Year-round (subject to Saudi Umrah visa schedules and seasonal capacity)',
      recommendedDuration: 'Flexible (commonly 5 to 7 nights in Makkah)',
      travelRoutes: ['Jeddah Airport → Makkah (Private coach, car, or Haramain High-Speed Rail)'],
      highlights: [
        'Accommodation tiers arranged according to your preference and availability',
        'Coordinated Jeddah Airport to Makkah ground transfers',
        'Optional guided Ziyarat visits arranged upon request',
        'Clear documentation guidance prior to departure'
      ],
      accommodationConsiderations:
        'Exact hotel names and walking or shuttle distances to Masjid al-Haram are confirmed transparently in writing when issuing your quote.',
      familyTravelInfo:
        'Elder-friendly and multi-generational family room configurations (quad/triple/connecting rooms) arranged upon request.',
      budgetGuidance:
        'Umrah rates fluctuate significantly by Islamic calendar months (Ramadan, Rabi-ul-Awwal, school holidays), airline fares, and Haram proximity.',
      travelNotes: [
        'Hotel names, exact walking distances to Masjid al-Haram, and flight schedules are confirmed only at quotation time based on current inventory.'
      ],
      itinerary: [
        {
          day: 'Arrival',
          title: 'Arrival & Transfer to Makkah',
          summary: 'Coordinated pickup from Jeddah or Haramain train connection to your confirmed accommodation.'
        },
        {
          day: 'Stay',
          title: 'Umrah & Prayer Days',
          summary: 'Unrushed days dedicated to worship at Masjid al-Haram with optional local Ziyarat arrangements.'
        },
        {
          day: 'Onward',
          title: 'Transfer to Madinah',
          summary: 'Comfortable road or Haramain High-Speed Railway transfer to Madinah.'
        }
      ],
      faqs: [
        {
          question: 'Can we customize how many nights we spend in Makkah vs. Madinah?',
          answer:
            'Yes. Customized Umrah itineraries allow you to choose your exact night split between Makkah and Madinah.'
        }
      ],
      relatedSlugs: ['madinah'],
      imageUrl: '/src/assets/images/dest_makkah_haram_1796317771593.jpg',
      imageAlt: 'Masjid al-Haram courtyard in Makkah illuminated at twilight',
      visualVariant: 'photo'
    },
    {
      id: 'dest-madinah',
      slug: 'madinah',
      name: 'Madinah',
      country: 'Saudi Arabia',
      regionLabel: 'Madinah Province',
      category: 'umrah',
      popular: true,
      tagline: 'Peaceful proximity to Al-Masjid an-Nabawi and Ziyarat coordination',
      seoTitle: 'Madinah Umrah Stays & Ziyarat Planning | MJ Travel & Tours',
      seoDescription:
        'Tranquil Madinah stays near Al-Masjid an-Nabawi coordinated with Makkah transfers and Umrah visa guidance.',
      description:
        'Calm, well-organized Madinah al-Munawwarah stays enabling families and individuals to spend tranquil days near Al-Masjid an-Nabawi with optional historical Ziyarat support.',
      locationAndAccess:
        'Accessible via Prince Mohammad bin Abdulaziz International Airport (Madinah) or Haramain High-Speed Rail / road coach from Makkah.',
      bestTravelSeason: 'Year-round (subject to Saudi Umrah visa schedules and seasonal capacity)',
      recommendedDuration: 'Flexible (commonly 4 to 7 nights in Madinah)',
      travelRoutes: ['Makkah → Madinah (Haramain Rail or intercity coach / private GMC)'],
      highlights: [
        'Accommodation options selected per your budget tier and family requirements',
        'Makkah–Madinah intercity coach or Haramain rail options',
        'Guidance on Nusuk app scheduling where applicable',
        'Optional historical Ziyarat coordination (Masjid Quba, Uhud)'
      ],
      accommodationConsiderations:
        'Markazia central ring options and accessible family stays are sourced based on your live travel dates.',
      familyTravelInfo:
        'Smooth wheelchair-accessible transfers and coordinated luggage handling available on private family packages.',
      budgetGuidance: 'Quoted together with Makkah nights, flights, and Umrah visa coordination.',
      travelNotes: [
        'All religious rituals and entry permits (such as Rawdah appointments via official platforms) remain subject to Saudi official regulations.'
      ],
      itinerary: [
        {
          day: 'Arrival',
          title: 'Check-in in Madinah',
          summary: 'Smooth transfer and hotel check-in near Al-Masjid an-Nabawi.'
        },
        {
          day: 'Stay',
          title: 'Worship & Historical Ziyarat',
          summary: 'Peaceful prayer schedule with optional visits to Masjid Quba and Mount Uhud.'
        },
        {
          day: 'Departure',
          title: 'Airport Transfer',
          summary: 'Timely departure transfer to Madinah or Jeddah airport.'
        }
      ],
      faqs: [
        {
          question: 'How do pilgrims travel between Makkah and Madinah?',
          answer:
            'Depending on your package tier, transfers are arranged via group coach, private family SUV/van, or the Haramain High-Speed Railway.'
        }
      ],
      relatedSlugs: ['makkah'],
      imageUrl: '/src/assets/images/dest_madinah_nabawi_1796317772137.jpg',
      imageAlt: 'Al-Masjid an-Nabawi courtyard and shading canopies in Madinah at dawn',
      visualVariant: 'photo'
    },
    {
      id: 'dest-dubai',
      slug: 'dubai-tour-packages',
      name: 'Dubai & UAE',
      country: 'United Arab Emirates',
      regionLabel: 'Middle East',
      category: 'international',
      popular: true,
      tagline: 'Modern skyline, desert safaris, and family entertainment',
      seoTitle: 'Dubai Tour Packages From Pakistan & Family Guide | MJ Travel & Tours',
      seoDescription:
        'Plan Dubai tour packages from Pakistan (Islamabad, Lahore, Karachi) with desert safari, city sightseeing, hotel coordination, and UAE visa guidance.',
      description:
        'A seamless international getaway combining Downtown Dubai landmarks, Dubai Marina cruises, desert evening safaris, and cultural excursions to Abu Dhabi.',
      locationAndAccess:
        'Direct 3 to 3.5 hour flights operate from Islamabad, Lahore, Karachi, Peshawar, and Sialkot to Dubai (DXB) and Sharjah.',
      bestTravelSeason: 'October to April for pleasant outdoor sightseeing',
      recommendedDuration: '4 to 6 Days (Customizable)',
      travelRoutes: ['Pakistan hubs → Dubai International (DXB) / Sharjah → Abu Dhabi day excursion'],
      highlights: [
        'Old Dubai creek heritage and modern Downtown skyline',
        'Desert dune safari and evening camp experience',
        'Dubai Marina waterfront and Palm Jumeirah',
        'Optional Abu Dhabi Sheikh Zayed Grand Mosque day tour'
      ],
      accommodationConsiderations:
        'Popular zones for Pakistani families include Deira/Bur Dubai (value & transit), Sheikh Zayed Road, and Dubai Marina.',
      familyTravelInfo:
        'Short flight time, abundant halal dining, and family parks make Dubai one of Pakistan’s easiest first international trips.',
      budgetGuidance:
        'Seasonal airfares and UAE visa requirements shift rates between summer and winter peak months; request a custom quote for current figures.',
      travelNotes: [
        'Visa assistance available for eligible travelers; requirements depend on passport and UAE immigration rules.'
      ],
      itinerary: [
        {
          day: 'Day 1',
          title: 'Arrival & Marina Evening',
          summary: 'Airport pickup, hotel check-in, and relaxed evening along Dubai Marina.'
        },
        {
          day: 'Day 2',
          title: 'City Tour & Downtown',
          summary: 'Guided half-day Dubai highlights covering heritage quarters and modern landmarks.'
        },
        {
          day: 'Day 3',
          title: 'Desert Safari',
          summary: 'Afternoon desert excursion with dinner under open desert skies.'
        },
        {
          day: 'Day 4',
          title: 'Abu Dhabi or Leisure',
          summary: 'Optional Abu Dhabi day tour or shopping and theme park leisure.'
        },
        {
          day: 'Day 5',
          title: 'Departure',
          summary: 'Checkout and airport transfer.'
        }
      ],
      faqs: [
        {
          question: 'Do Pakistani citizens need a visa before traveling to Dubai?',
          answer:
            'Yes, Pakistani passport holders require an approved UAE visa prior to departure. Approval is decided solely by UAE immigration authorities.'
        }
      ],
      relatedSlugs: ['turkey-tour-packages', 'azerbaijan-tour-packages', 'saudi-arabia-tour-packages'],
      imageUrl: '/src/assets/images/dest_dubai_skyline_1796317773270.jpg',
      imageAlt: 'Dubai Marina illuminated waterfront skyline at dusk',
      visualVariant: 'photo'
    },
    {
      id: 'dest-turkey',
      slug: 'turkey-tour-packages',
      name: 'Turkey',
      country: 'Türkiye',
      regionLabel: 'Eurasia',
      category: 'international',
      popular: true,
      tagline: 'Istanbul Bosphorus heritage, Cappadocia valleys, and coastal charm',
      seoTitle: 'Turkey Tour Packages From Pakistan – Istanbul & Cappadocia | MJ Travel & Tours',
      seoDescription:
        'Explore Turkey tour packages from Pakistan covering Istanbul, Bosphorus cruises, Cappadocia, and Antalya with visa document guidance.',
      description:
        'Bridge two continents with curated itineraries linking Istanbul’s Ottoman landmarks and Bosphorus cruises with Cappadocia’s fairy chimneys or Antalya’s Mediterranean coast.',
      locationAndAccess:
        'Direct or one-stop flights connect Islamabad, Lahore, and Karachi to Istanbul (IST / SAW).',
      bestTravelSeason: 'April to June and September to November',
      recommendedDuration: '6 to 8 Days (Customizable)',
      travelRoutes: ['Pakistan → Istanbul → Domestic flight to Kayseri/Nevşehir (Cappadocia) → Istanbul'],
      highlights: [
        'Sultanahmet historic peninsula and Bosphorus cruise',
        'Cappadocia valleys and panoramic viewpoints',
        'Bursa or Princes’ Islands day excursion',
        'Turkish culinary and bazaar experiences'
      ],
      accommodationConsiderations:
        'Sultanahmet suits first-time heritage sightseeing; Taksim/Nişantaşı offers modern dining; Cappadocia features stone cave-style stays.',
      familyTravelInfo:
        'Combining Istanbul with Bursa or Cappadocia via short domestic flights avoids overnight bus fatigue.',
      budgetGuidance:
        'Rates depend on flight season, domestic Istanbul–Cappadocia flights, and boutique vs. 4-star/5-star hotel choice.',
      travelNotes: [
        'Visa eligibility and e-Visa / sticker visa rules vary by nationality and supporting visas held.'
      ],
      itinerary: [
        {
          day: 'Day 1–3',
          title: 'Istanbul Heritage & Bosphorus',
          summary: 'Explore historic mosques, palaces, Grand Bazaar, and a scenic Bosphorus boat cruise.'
        },
        {
          day: 'Day 4–6',
          title: 'Cappadocia Exploration',
          summary: 'Domestic flight to Cappadocia for valley viewpoints, underground cities, and artisan workshops.'
        },
        {
          day: 'Day 7',
          title: 'Return to Istanbul & Departure',
          summary: 'Connect back for your international flight home.'
        }
      ],
      faqs: [
        {
          question: 'How early should Pakistani travelers apply for a Türkiye visa?',
          answer:
            'Apply at least 4 to 6 weeks ahead through official visa channels, unless you hold a valid qualifying visa (such as Schengen, UK, or US) that meets e-Visa conditions.'
        }
      ],
      relatedSlugs: ['azerbaijan-tour-packages', 'dubai-tour-packages', 'europe-tour-packages'],
      imageUrl: '/src/assets/images/dest_istanbul_bosphorus_1796317773354.jpg',
      imageAlt: 'Golden hour sunset view over Istanbul Bosphorus and Ottoman domes',
      visualVariant: 'photo'
    },
    {
      id: 'dest-malaysia',
      slug: 'malaysia-tour-packages',
      name: 'Malaysia',
      country: 'Malaysia',
      regionLabel: 'Southeast Asia',
      category: 'international',
      popular: true,
      tagline: 'Kuala Lumpur skyline, Genting highlands, and Langkawi beaches',
      seoTitle: 'Malaysia Tour Packages From Pakistan – KL & Langkawi | MJ Travel & Tours',
      seoDescription:
        'Tailored Malaysia tour packages from Pakistan covering Kuala Lumpur, Genting Highlands, and Langkawi with halal-friendly family planning.',
      description:
        'A family-friendly Southeast Asian journey blending vibrant Kuala Lumpur, cool mountain air at Genting Highlands, and coastal relaxation in Langkawi or Penang.',
      locationAndAccess: 'Direct and one-stop flights connect major Pakistani hubs to Kuala Lumpur (KUL).',
      bestTravelSeason: 'Year-round (west coast islands like Langkawi peak November – April)',
      recommendedDuration: '5 to 7 Days (Customizable)',
      travelRoutes: ['Pakistan → Kuala Lumpur → Genting Highlands day trip → Langkawi flight → Kuala Lumpur'],
      highlights: [
        'Kuala Lumpur city landmarks and Batu Caves',
        'Genting Highlands cable car day excursion',
        'Langkawi island hopping and sky bridge views',
        'Halal-friendly dining and shopping districts'
      ],
      accommodationConsiderations:
        'Bukit Bintang / KLCC stays provide central walkability; Pantai Cenang or Tanjung Rhu suits Langkawi beach stays.',
      familyTravelInfo:
        'Widespread halal dining and theme attractions make Malaysia especially welcoming for Pakistani families.',
      budgetGuidance: 'Quoted based on airfare timing and whether Langkawi domestic flights are included.',
      travelNotes: ['Check Malaysia Digital Arrival Card (MDAC) and visa requirements prior to departure.'],
      itinerary: [
        {
          day: 'Day 1–2',
          title: 'Kuala Lumpur Arrival & City Tour',
          summary: 'Airport transfer, city highlights, and evening Bukit Bintang stroll.'
        },
        {
          day: 'Day 3',
          title: 'Genting Highlands',
          summary: 'Day trip to cool highland resorts with scenic Awana SkyWay ride.'
        },
        {
          day: 'Day 4–5',
          title: 'Langkawi Coast',
          summary: 'Optional domestic flight to Langkawi for beaches and island tours.'
        },
        {
          day: 'Day 6',
          title: 'Departure',
          summary: 'Airport transfer for return flight.'
        }
      ],
      faqs: [
        {
          question: 'Do travelers need to fill out the Malaysia Digital Arrival Card (MDAC)?',
          answer:
            'Yes, check current MDAC rules on the official Immigration Department of Malaysia portal within 3 days before arrival.'
        }
      ],
      relatedSlugs: ['thailand-tour-packages', 'maldives-tour-packages', 'dubai-tour-packages'],
      imageUrl: '/src/assets/images/dest_malaysia_kuala_lumpur_1796384285943.jpg',
      imageAlt: 'Kuala Lumpur Petronas Twin Towers illuminated skyline at twilight in Malaysia',
      visualVariant: 'photo'
    },
    {
      id: 'dest-thailand',
      slug: 'thailand-tour-packages',
      name: 'Thailand',
      country: 'Thailand',
      regionLabel: 'Southeast Asia',
      category: 'international',
      popular: true,
      tagline: 'Bangkok cultural temples, Phuket bays, and Krabi limestone cliffs',
      seoTitle: 'Thailand Tour Packages From Pakistan – Bangkok, Phuket & Krabi | MJ Travel & Tours',
      seoDescription:
        'Customized Thailand tour packages from Pakistan covering Bangkok, Phuket, and Krabi with visa checklist guidance.',
      description:
        'Tailored island and city itineraries pairing Bangkok’s riverfront markets with Phuket or Krabi’s emerald Andaman bays and leisure resorts.',
      locationAndAccess: 'Direct and connecting flights from Pakistan to Bangkok (BKK) and Phuket (HKT).',
      bestTravelSeason: 'November to April for dry Andaman coast weather',
      recommendedDuration: '5 to 7 Days (Customizable)',
      travelRoutes: ['Pakistan → Bangkok → Phuket / Krabi domestic flight → Return'],
      highlights: [
        'Bangkok Chao Phraya river cruise and city sights',
        'Phuket coastal viewpoints and island excursions',
        'Krabi limestone cliffs and Phang Nga Bay',
        'Flexible pacing for couples or families'
      ],
      accommodationConsiderations:
        'We arrange coastal resorts in Krabi (Ao Nang) or Phuket plus central Bangkok properties near transit.',
      familyTravelInfo:
        'Halal-certified dining is readily available in Bangkok, Phuket, and Krabi with advance restaurant planning.',
      budgetGuidance: 'Varies by island transfer choices, season (Nov–Apr peak), and resort tier.',
      travelNotes: ['Thailand e-Visa or embassy requirements depend on passport nationality.'],
      itinerary: [
        {
          day: 'Day 1–2',
          title: 'Bangkok Discovery',
          summary: 'Arrival, riverfront dining, and cultural city tour.'
        },
        {
          day: 'Day 3–5',
          title: 'Phuket or Krabi Island Stay',
          summary: 'Fly south for beach leisure and full-day Andaman boat excursions.'
        },
        {
          day: 'Day 6',
          title: 'Return Departure',
          summary: 'Connect back through Bangkok or Phuket international airport.'
        }
      ],
      faqs: [
        {
          question: 'Can we skip Bangkok and fly directly into Phuket or Krabi?',
          answer:
            'Yes, connecting itineraries via Bangkok or Middle Eastern hubs allow direct coastal holidays in Phuket or Krabi.'
        }
      ],
      relatedSlugs: ['malaysia-tour-packages', 'maldives-tour-packages'],
      imageUrl: '/src/assets/images/dest_thailand_andaman_bay_1796384286108.jpg',
      imageAlt: 'Emerald Andaman Sea cove framed by limestone cliffs and longtail boat in Krabi Thailand',
      visualVariant: 'photo'
    },
    {
      id: 'dest-azerbaijan',
      slug: 'azerbaijan-tour-packages',
      name: 'Azerbaijan',
      country: 'Azerbaijan',
      regionLabel: 'South Caucasus',
      category: 'international',
      popular: true,
      tagline: 'Baku Old City, Caspian boulevard, and Shahdag mountain peaks',
      seoTitle: 'Azerbaijan & Baku Tour Packages From Pakistan | MJ Travel & Tours',
      seoDescription:
        'Explore Baku, Gabala, and Shahdag tour packages from Pakistan with e-Visa guidance and customized family itineraries.',
      description:
        'Discover the Silk Road charm of Baku’s UNESCO-listed Old City alongside modern Caspian architecture, Gobustan rock art, and the Caucasus mountains of Gabala and Shahdag.',
      locationAndAccess: 'Direct flights from Islamabad and Lahore (seasonal/carrier dependent) or connecting routes via Gulf hubs to Baku (GYD).',
      bestTravelSeason: 'April to June and September to October (winter for Shahdag snow)',
      recommendedDuration: '4 to 6 Days (Customizable)',
      travelRoutes: ['Pakistan → Baku (GYD) → Absheron / Gobustan → Gabala or Shahdag day/overnight trip'],
      highlights: [
        'Icherisheher (Baku Old City) and Flame Towers views',
        'Heydar Aliyev Center exterior and Baku Boulevard',
        'Absheron Peninsula Ateshgah and Yanar Dag',
        'Gabala or Shahdag Caucasus mountain day trip'
      ],
      accommodationConsiderations:
        'Central Nizami Street and Fountains Square hotels keep restaurants and the Caspian promenade within walking distance.',
      familyTravelInfo: 'Compact geography and accessible e-Visa process make Baku ideal for 4 to 6 day family breaks.',
      budgetGuidance: 'Quoted based on direct vs. connecting flight selection and mountain day trips.',
      travelNotes: ['ASAN e-Visa is available for many eligible nationalities; verify passport eligibility on the official portal.'],
      itinerary: [
        {
          day: 'Day 1–2',
          title: 'Baku Heritage & Modern Skyline',
          summary: 'Guided walk through Old City lanes, Highland Park, and Caspian promenade.'
        },
        {
          day: 'Day 3',
          title: 'Absheron & Gobustan',
          summary: 'Explore ancient petroglyphs and historic fire sites outside Baku.'
        },
        {
          day: 'Day 4',
          title: 'Gabala or Shahdag Excursion',
          summary: 'Full-day mountain escape to Nohur Lake and Tufandag cable car.'
        },
        {
          day: 'Day 5',
          title: 'Departure',
          summary: 'Airport transfer from Heydar Aliyev International Airport.'
        }
      ],
      faqs: [
        {
          question: 'Are Pakistani citizens eligible for Azerbaijan ASAN e-Visa?',
          answer:
            'Pakistani passport holders can check current ASAN e-Visa eligibility and processing options directly on the official evisa.gov.az portal.'
        }
      ],
      relatedSlugs: ['turkey-tour-packages', 'dubai-tour-packages'],
      imageUrl: '/src/assets/images/dest_azerbaijan_baku_skyline_1796384287275.jpg',
      imageAlt: 'Baku Caspian Sea waterfront boulevard, Old City walls, and Flame Towers in Azerbaijan',
      visualVariant: 'photo'
    },
    {
      id: 'dest-saudi',
      slug: 'saudi-arabia-tour-packages',
      name: 'Saudi Arabia',
      country: 'Saudi Arabia',
      regionLabel: 'Middle East',
      category: 'international',
      popular: false,
      tagline: 'Riyadh heritage, AlUla desert canyons, and Red Sea gateways',
      seoTitle: 'Saudi Arabia Heritage & Stopover Tours | MJ Travel & Tours',
      seoDescription:
        'Combine Riyadh, Diriyah, Jeddah Al-Balad, and AlUla cultural sightseeing with your Saudi travel itinerary.',
      description:
        'Beyond spiritual journeys, explore Saudi Arabia’s expanding cultural circuits including historic Diriyah in Riyadh, Jeddah’s Al-Balad coral architecture, and AlUla’s sandstone valleys.',
      locationAndAccess: 'Direct flights from Pakistani hubs to Jeddah (JED), Riyadh (RUH), and Dammam (DMM).',
      bestTravelSeason: 'November to March for mild desert weather',
      recommendedDuration: '4 to 6 Days (Customizable)',
      travelRoutes: ['Jeddah → Riyadh / Diriyah → AlUla (domestic flight)'],
      highlights: [
        'Jeddah Al-Balad historic district and Corniche',
        'Riyadh Boulevard and Diriyah heritage zone',
        'AlUla desert landscapes (seasonal customized add-on)',
        'Seamless domestic connections via air or rail'
      ],
      accommodationConsiderations: 'Tailored to city sightseeing or coastal Corniche stays.',
      familyTravelInfo: 'Easy to pair as a post-Umrah cultural extension for families.',
      budgetGuidance: 'Quoted based on domestic flights and AlUla or Riyadh stay additions.',
      travelNotes: ['Entry visa category (tourist, transit, or Umrah) depends on passport and itinerary.'],
      itinerary: [
        {
          day: 'Day 1–2',
          title: 'Riyadh & Diriyah',
          summary: 'Explore historic At-Turaif heritage district and modern Riyadh landmarks.'
        },
        {
          day: 'Day 3–4',
          title: 'Jeddah Al-Balad',
          summary: 'Walk the historic Red Sea quarter and waterfront promenade.'
        },
        {
          day: 'Day 5',
          title: 'Departure',
          summary: 'Airport transfer for your onward journey.'
        }
      ],
      faqs: [
        {
          question: 'Can Saudi sightseeing be combined with an Umrah trip?',
          answer:
            'Subject to visa conditions on your passport and ticket, cultural extensions to Jeddah or Riyadh can be planned alongside your itinerary.'
        }
      ],
      relatedSlugs: ['dubai-tour-packages', 'makkah', 'madinah'],
      imageAlt: 'Desert canyon and heritage arch graphic for Saudi Arabia cultural tours',
      visualVariant: 'desert-heritage'
    },
    {
      id: 'dest-maldives',
      slug: 'maldives-tour-packages',
      name: 'Maldives',
      country: 'Maldives',
      regionLabel: 'Indian Ocean',
      category: 'international',
      popular: false,
      tagline: 'Turquoise Indian Ocean atolls and tranquil island retreats',
      seoTitle: 'Maldives Tour & Honeymoon Packages From Pakistan | MJ Travel & Tours',
      seoDescription:
        'Plan Maldives honeymoon and family island packages from Pakistan with speedboat/seaplane transfers and local island or resort stays.',
      description:
        'Ideal for honeymoons and quiet coastal rest, our Maldives planning coordinates speedboat or seaplane transfers with guesthouse or resort stays tailored to your budget.',
      locationAndAccess: 'One-stop flights via Colombo, Dubai, Doha, or Kuala Lumpur to Velana International Airport (MLE), Malé.',
      bestTravelSeason: 'November to April for calm seas and sunshine',
      recommendedDuration: '4 to 5 Days (Customizable)',
      travelRoutes: ['Pakistan → Hub → Malé (MLE) → Speedboat or seaplane to atoll island'],
      highlights: [
        'Maafushi local island or private atoll resort options',
        'Snorkeling excursions and sandbank picnics',
        'Coordinated Malé Airport boat transfers',
        'Honeymoon and family itinerary customization'
      ],
      accommodationConsiderations:
        'Choose between value-friendly inhabited islands like Maafushi or private all-inclusive atoll resorts.',
      familyTravelInfo: 'Halal meals and serene lagoon waters suit both honeymoon couples and quiet family breaks.',
      budgetGuidance:
        'Costs vary dramatically between local island guesthouses (speedboat transfer) and private luxury resorts (seaplane transfer).',
      travelNotes: ['Maldives Traveller Declaration (IMUGA) must be completed online prior to arrival.'],
      itinerary: [
        {
          day: 'Day 1',
          title: 'Malé Arrival & Atoll Transfer',
          summary: 'Meet & greet at Velana International Airport and speedboat transfer to your island.'
        },
        {
          day: 'Day 2–3',
          title: 'Lagoon Leisure & Excursions',
          summary: 'Optional reef snorkeling, sunset dolphin cruise, and beach relaxation.'
        },
        {
          day: 'Day 4',
          title: 'Return Transfer',
          summary: 'Speedboat back to Malé for departure.'
        }
      ],
      faqs: [
        {
          question: 'How long is a typical Maldives holiday from Pakistan?',
          answer: '4 to 5 nights allows comfortable arrival recovery and full-day reef and sandbank excursions.'
        }
      ],
      relatedSlugs: ['thailand-tour-packages', 'malaysia-tour-packages'],
      imageAlt: 'Minimalist Indian Ocean atoll horizon graphic for Maldives holidays',
      visualVariant: 'atoll-horizon'
    },
    {
      id: 'dest-europe',
      slug: 'europe-tour-packages',
      name: 'Europe',
      country: 'Multi-Country (Schengen & UK)',
      regionLabel: 'Europe',
      category: 'international',
      popular: false,
      tagline: 'Classic European capitals, Swiss alpine rail, and Mediterranean culture',
      seoTitle: 'Europe & Schengen Tour Packages From Pakistan | MJ Travel & Tours',
      seoDescription:
        'Custom multi-city Europe tour planning from Pakistan with rail transfers, hotel itineraries, and Schengen visa document checklists.',
      description:
        'Structured multi-city itineraries across France, Switzerland, Italy, Spain, or the United Kingdom with coordinated rail transfers, sightseeing recommendations, and visa documentation planning.',
      locationAndAccess: 'International flights from Islamabad, Lahore, and Karachi into major European gateways.',
      bestTravelSeason: 'May to September for alpine & coastal routes; spring/autumn for city culture',
      recommendedDuration: '7 to 12 Days (Customizable)',
      travelRoutes: ['Paris → Swiss Rail (Zurich / Lucerne / Interlaken) → Milan / Rome'],
      highlights: [
        'Paris, Rome, Zurich, Lucerne, or London custom combinations',
        'High-speed rail and intercity transfer planning',
        'Hotel booking support matched to Schengen visa schedules',
        'Guided attraction ticket coordination'
      ],
      accommodationConsiderations: 'Central transit-connected 3-star and 4-star stays help minimize local commute times.',
      familyTravelInfo: 'High-speed European rail makes multi-city family travel smooth when luggage is packed light.',
      budgetGuidance: 'Quoted per custom route, flight season, rail passes, and hotel standard.',
      travelNotes: ['Schengen and UK visas must be applied for well in advance through official VFS/embassy channels.'],
      itinerary: [
        {
          day: 'Day 1–3',
          title: 'First Gateway City',
          summary: 'Arrival, central accommodation check-in, and curated museum and city walks.'
        },
        {
          day: 'Day 4–6',
          title: 'Scenic Rail & Alpine Region',
          summary: 'Intercity rail journey to Swiss lakes or Mediterranean coastal hubs.'
        },
        {
          day: 'Day 7–9',
          title: 'Cultural Finale & Departure',
          summary: 'Explore historic squares and depart from your final European hub.'
        }
      ],
      faqs: [
        {
          question: 'When should we start planning a Europe trip from Pakistan?',
          answer:
            'Begin at least 8 to 12 weeks prior to travel to allow adequate time for official Schengen or UK visa appointments and processing.'
        }
      ],
      relatedSlugs: ['turkey-tour-packages', 'dubai-tour-packages'],
      imageAlt: 'Classical European architectural skyline motif for multi-country tours',
      visualVariant: 'continental-grand'
    }
  ],
  packages: [
    {
      id: 'pkg-hunza-family',
      slug: 'hunza-gilgit-heritage-discovery',
      name: 'Hunza & Gilgit Heritage Discovery',
      destinationSlug: 'hunza-tour-packages',
      destinationName: 'Hunza Valley, Pakistan',
      category: 'domestic',
      subCategory: 'Family & Sightseeing',
      duration: '5 Days / 4 Nights (Customizable)',
      departureCity: 'Islamabad / Lahore / Karachi (Custom departures available)',
      hotelCategory: 'Arranged per preference (Standard to Deluxe)',
      flightDetails: 'Road transport or optional Gilgit airfare on request',
      transportArrangements: 'Dedicated air-conditioned vehicle with experienced mountain driver',
      visaAssistance: 'Not required for domestic travel (CNIC / Passport for foreign guests)',
      travelDates: 'Flexible departures (April – October recommended)',
      priceText: 'Contact for Price',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Private transport coordination',
        'Accommodation arrangement per selected tier',
        'Custom day-by-day itinerary planning',
        'Dedicated trip support'
      ],
      exclusions: [
        'Personal expenses and entry tickets unless requested',
        'Meals beyond confirmed hotel plan',
        'Optional adventure activities'
      ],
      featured: true,
      summary:
        'Explore Karimabad, Baltit Fort, Attabad Lake, and Passu Cones with a pace designed for families and sightseeing groups.'
    },
    {
      id: 'pkg-skardu-alpine',
      slug: 'skardu-baltistan-alpine-retreat',
      name: 'Skardu & Baltistan Alpine Retreat',
      destinationSlug: 'skardu-tour-packages',
      destinationName: 'Skardu, Pakistan',
      category: 'domestic',
      subCategory: 'Adventure & Sightseeing',
      duration: '5 Days / 4 Nights (Customizable)',
      departureCity: 'Islamabad (Air or Road options)',
      hotelCategory: 'Arranged per preference',
      flightDetails: 'Optional Skardu flights quoted upon availability',
      transportArrangements: 'Private SUV / Hiace with local 4x4 support for Deosai',
      visaAssistance: 'Not required for Pakistani nationals',
      travelDates: 'May – October',
      priceText: 'Request a Quote',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Transport & local route coordination',
        'Hotel sourcing based on group size',
        'Customized sightseeing schedule'
      ],
      exclusions: [
        'Airfare unless explicitly quoted',
        'National park fees & personal gear',
        'Unscheduled weather delays'
      ],
      featured: true,
      summary:
        'Discover Upper Kachura Lake, Shigar Fort, Katpana Cold Desert, and seasonal Deosai Plateau excursions.'
    },
    {
      id: 'pkg-swat-honeymoon',
      slug: 'swat-kalam-valley-escape',
      name: 'Swat & Kalam Valley Escape',
      destinationSlug: 'swat-tour-packages',
      destinationName: 'Swat & Kalam, Pakistan',
      category: 'domestic',
      subCategory: 'Honeymoon & Family Tours',
      duration: '4 Days / 3 Nights (Customizable)',
      departureCity: 'Islamabad / Peshawar / Lahore',
      hotelCategory: 'Riverside or valley retreats per tier',
      flightDetails: 'Road journey via Swat Expressway',
      transportArrangements: 'Private sedan or family van plus local jeep option for Mahodand',
      visaAssistance: 'Not required for domestic travel',
      travelDates: 'Year-round flexible departures',
      priceText: 'Contact for Price',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Private vehicle coordination',
        'Hotel stay arrangement',
        'Malam Jabba & Kalam sightseeing plan'
      ],
      exclusions: ['Chairlift / jeep excursion tickets unless included in quote', 'Personal dining & tips'],
      featured: false,
      summary: 'Tailored couple or family retreat featuring Malam Jabba, Kalam pine forests, and alpine lake day trips.'
    },
    {
      id: 'pkg-naran-family',
      slug: 'naran-kaghan-shogran-tour',
      name: 'Naran Kaghan & Shogran Tour',
      destinationSlug: 'naran-kaghan-tour-packages',
      destinationName: 'Naran Kaghan, Pakistan',
      category: 'domestic',
      subCategory: 'Family Tours',
      duration: '3 Days / 2 Nights (Customizable)',
      departureCity: 'Islamabad / Lahore',
      hotelCategory: 'Arranged per group preference',
      flightDetails: 'Road transport via Hazara Motorway',
      transportArrangements: 'Private AC vehicle with optional Lake Saif-ul-Malook 4x4 jeep',
      visaAssistance: 'Not required for domestic travel',
      travelDates: 'May – September',
      priceText: 'Request a Quote',
      availabilityStatus: 'Inquiry Open',
      includedServices: ['Round-trip private transport coordination', 'Hotel booking support', 'Custom family pacing'],
      exclusions: ['4x4 jeep rentals unless specified in final quote', 'Personal meals & entry fees'],
      featured: false,
      summary: 'Short, refreshing mountain itinerary covering Shogran, Naran, Lake Saif-ul-Malook, and Kunhar River.'
    },
    {
      id: 'pkg-murree-retreat',
      slug: 'murree-galiyat-weekend-retreat',
      name: 'Murree & Galiyat Weekend Retreat',
      destinationSlug: 'murree-tour-packages',
      destinationName: 'Murree & Galiyat, Pakistan',
      category: 'domestic',
      subCategory: 'Family & Weekend',
      duration: '2 Days / 1 Night (Customizable)',
      departureCity: 'Islamabad / Rawalpindi / Lahore',
      hotelCategory: 'Hill station stays per preference',
      flightDetails: 'Road transfer',
      transportArrangements: 'Private car or family van',
      visaAssistance: 'Not required',
      travelDates: 'Year-round departures',
      priceText: 'Contact for Price',
      availabilityStatus: 'Inquiry Open',
      includedServices: ['Transport coordination', 'Accommodation arrangement', 'Ayubia & Nathia Gali route guidance'],
      exclusions: ['Personal shopping, dining, and chairlift tickets'],
      featured: false,
      summary: 'Convenient weekend getaway through Nathia Gali, Ayubia Pipeline Track, and pine-shaded viewpoints.'
    },
    {
      id: 'pkg-neelum-kashmir',
      slug: 'neelum-valley-kashmir-explorer',
      name: 'Neelum Valley Kashmir Explorer',
      destinationSlug: 'neelum-valley-tour-packages',
      destinationName: 'Neelum Valley, Azad Kashmir',
      category: 'domestic',
      subCategory: 'Family & Sightseeing',
      duration: '4 Days / 3 Nights (Customizable)',
      departureCity: 'Islamabad / Rawalpindi / Lahore',
      hotelCategory: 'Riverside lodges per preference',
      flightDetails: 'Road journey via Muzaffarabad',
      transportArrangements: 'Private car/van plus 4x4 jeep for Kel & Taobat',
      visaAssistance: 'Not required for Pakistani nationals',
      travelDates: 'April – October',
      priceText: 'Request a Quote',
      availabilityStatus: 'Inquiry Open',
      includedServices: ['Private transport coordination', 'Accommodation booking', 'Sharda & Arang Kel planning'],
      exclusions: ['Chairlift tickets & 4x4 local hires unless quoted', 'Personal meals'],
      featured: false,
      summary: 'Discover Keran, Sharda heritage ruins, and hilltop Arang Kel meadows across Azad Kashmir.'
    },
    {
      id: 'pkg-fairy-meadows',
      slug: 'fairy-meadows-nanga-parbat-expedition',
      name: 'Fairy Meadows & Nanga Parbat Trek',
      destinationSlug: 'fairy-meadows-tour-packages',
      destinationName: 'Fairy Meadows, Pakistan',
      category: 'domestic',
      subCategory: 'Adventure & Sightseeing',
      duration: '4 Days / 3 Nights (Customizable)',
      departureCity: 'Islamabad / Lahore',
      hotelCategory: 'Wooden mountain cabins & alpine camps',
      flightDetails: 'Road transport to Raikot Bridge',
      transportArrangements: 'Private vehicle to Raikot + local 4x4 jeep to Tattu',
      visaAssistance: 'Not required for domestic travel',
      travelDates: 'May – September',
      priceText: 'Request a Quote',
      availabilityStatus: 'Inquiry Open',
      includedServices: ['Road transport to Raikot Bridge', 'Local 4x4 jeep coordination', 'Meadow cabin stay'],
      exclusions: ['Horse/porter hire', 'Personal trekking gear & meals'],
      featured: false,
      summary: 'Guided mountain getaway facing Nanga Parbat with Raikot 4x4 ascent and Beyal Camp day hike.'
    },
    {
      id: 'pkg-umrah-economy',
      slug: 'economy-umrah',
      name: 'Economy Umrah Package',
      destinationSlug: 'makkah',
      destinationName: 'Makkah & Madinah, Saudi Arabia',
      category: 'umrah',
      subCategory: 'Economy Umrah',
      duration: '7, 10, or 14 Days (Customizable)',
      departureCity: 'Islamabad, Lahore, Karachi, Peshawar & Faisalabad departures',
      hotelCategory: 'Economy tier (confirmed upon quotation)',
      flightDetails: 'Direct or connecting options quoted per travel dates',
      distanceFromHaram: 'Shuttle-accessible or economy walking distance (verified at quote)',
      transportArrangements: 'Shared or arranged intercity Makkah–Madinah & airport transfers',
      visaAssistance: 'Umrah visa processing coordination included in full package',
      travelDates: 'Open for custom departure dates (including 2027 planning)',
      priceText: 'Request a Quote',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Umrah visa application coordination',
        'Makkah & Madinah accommodation arrangement',
        'Ground transport coordination between Jeddah, Makkah, and Madinah',
        'Pre-departure guidance'
      ],
      exclusions: [
        'Personal expenses and meals unless specified',
        'Optional private Ziyarat tours unless added',
        'Excess baggage fees'
      ],
      featured: true,
      summary:
        'Practical, budget-conscious Umrah planning covering visa coordination, confirmed stays, and essential ground transfers.'
    },
    {
      id: 'pkg-umrah-standard',
      slug: 'standard-umrah',
      name: 'Standard Umrah Package',
      destinationSlug: 'makkah',
      destinationName: 'Makkah & Madinah, Saudi Arabia',
      category: 'umrah',
      subCategory: 'Standard Umrah',
      duration: '7, 10, or 14 Days (Customizable)',
      departureCity: 'Islamabad, Lahore, Karachi & international hubs',
      hotelCategory: 'Standard / Mid-range hotels (verified at quotation)',
      flightDetails: 'Confirmed carrier options shared with live quote',
      distanceFromHaram: 'Balanced proximity to Haramain (exact distance verified at quote)',
      transportArrangements: 'Coordinated coach or private family transfers on request',
      visaAssistance: 'Full Umrah visa documentation coordination',
      travelDates: 'Year-round subject to Saudi Umrah calendar',
      priceText: 'Contact for Price',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Umrah visa coordination',
        'Standard Makkah & Madinah hotel placement',
        'Intercity & airport ground transfers',
        'Optional Ziyarat excursion planning'
      ],
      exclusions: ['Meals unless breakfast/half-board is chosen', 'Personal laundry & phone expenses'],
      featured: false,
      summary:
        'Balanced comfort and convenience for individuals and couples seeking well-located stays in Makkah and Madinah.'
    },
    {
      id: 'pkg-umrah-premium',
      slug: 'premium-umrah',
      name: 'Premium Umrah Package',
      destinationSlug: 'madinah',
      destinationName: 'Makkah & Madinah, Saudi Arabia',
      category: 'umrah',
      subCategory: 'Premium Umrah',
      duration: '7 to 14 Days (Customizable)',
      departureCity: 'Islamabad, Lahore, Karachi & international departures',
      hotelCategory: 'Upper-tier hospitality options (verified at quotation)',
      flightDetails: 'Preferred direct flights or business-class options on request',
      distanceFromHaram: 'Close Haramain courtyard access (verified before booking)',
      transportArrangements: 'Private SUV / GMC or Haramain High-Speed Rail options',
      visaAssistance: 'Priority document preparation & Umrah visa coordination',
      travelDates: 'Custom departure dates',
      priceText: 'Request a Quote',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Tailored close-proximity accommodation options',
        'Private airport and Makkah–Madinah transfers',
        'Umrah visa coordination',
        'Dedicated itinerary support'
      ],
      exclusions: ['Personal incidentals and unrequested upgrades', 'Optional add-on excursions'],
      featured: true,
      summary:
        'Designed for travelers prioritizing close walking access to Masjid al-Haram and Al-Masjid an-Nabawi with private transfers.'
    },
    {
      id: 'pkg-umrah-family',
      slug: 'family-umrah',
      name: 'Family Umrah Package',
      destinationSlug: 'makkah',
      destinationName: 'Makkah & Madinah, Saudi Arabia',
      category: 'umrah',
      subCategory: 'Family Umrah',
      duration: 'Flexible Duration (7 – 15 Days)',
      departureCity: 'Islamabad, Lahore, Karachi & overseas family departures',
      hotelCategory: 'Family-suited quad/triple or connecting rooms',
      flightDetails: 'Family-seated itinerary options quoted per season',
      distanceFromHaram: 'Elder-friendly access options verified at quotation',
      transportArrangements: 'Private family van / coaster for airport, Makkah, Madinah & Ziyarat',
      visaAssistance: 'Group & family Umrah visa coordination',
      travelDates: 'School holidays & custom family dates',
      priceText: 'Contact for Price',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Family room configuration planning',
        'Private vehicle transfers suited for elders and children',
        'Umrah visa guidance for all family members',
        'Optional guided Ziyarat in Makkah & Madinah'
      ],
      exclusions: ['Personal expenses and travel insurance unless added', 'Meals outside confirmed hotel plan'],
      featured: false,
      summary:
        'Thoughtfully paced Umrah arrangements tailored for multi-generational families traveling with elders or children.'
    },
    {
      id: 'pkg-umrah-custom',
      slug: 'customized-umrah',
      name: 'Customized Umrah Package',
      destinationSlug: 'madinah',
      destinationName: 'Makkah & Madinah, Saudi Arabia',
      category: 'umrah',
      subCategory: 'Customized Umrah',
      duration: 'Fully Custom Nights',
      departureCity: 'Any Pakistani or international hub',
      hotelCategory: 'Chosen to match your specific criteria',
      flightDetails: 'Flexible airline, cabin, and stopover selection',
      distanceFromHaram: 'Matched to your preferred distance & budget',
      transportArrangements: 'Haramain train, private sedan, or group coach',
      visaAssistance: 'Complete documentation guidance',
      travelDates: 'Your chosen dates',
      priceText: 'Request a Quote',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Bespoke night split between Makkah & Madinah',
        'Custom flight & transfer selection',
        'Optional Riyadh, Jeddah, or AlUla stopover extension'
      ],
      exclusions: ['Defined transparently in your bespoke proposal'],
      featured: false,
      summary:
        'Build your exact Makkah and Madinah stay duration, room type, and transfer mode with one-on-one planning.'
    },
    {
      id: 'pkg-dubai-escape',
      slug: 'dubai-skyline-desert-holiday',
      name: 'Dubai Skyline & Desert Holiday',
      destinationSlug: 'dubai-tour-packages',
      destinationName: 'Dubai, United Arab Emirates',
      category: 'international',
      subCategory: 'City & Family',
      duration: '5 Days / 4 Nights (Customizable)',
      departureCity: 'Islamabad / Lahore / Karachi / Peshawar',
      hotelCategory: '3-Star, 4-Star, or 5-Star options per request',
      flightDetails: 'Quoted with current airline availability',
      transportArrangements: 'Return Dubai airport transfers & tour pickups',
      visaAssistance: 'UAE tourist visa guidance & submission support',
      travelDates: 'Year-round (Peak October – April)',
      priceText: 'Contact for Price',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Hotel accommodation coordination',
        'Return airport transfers',
        'Half-day Dubai city tour & Desert Safari planning',
        'Visa guidance where required'
      ],
      exclusions: [
        'UAE Tourism Dirham fee (paid at hotel)',
        'Airfare unless requested as air-inclusive',
        'Optional attraction tickets'
      ],
      featured: true,
      summary:
        'Balanced Dubai holiday combining iconic city landmarks, Marina waterfront evenings, and an authentic desert safari.'
    },
    {
      id: 'pkg-turkey-heritage',
      slug: 'turkey-bosphorus-cappadocia-tour',
      name: 'Turkey Bosphorus & Cappadocia Tour',
      destinationSlug: 'turkey-tour-packages',
      destinationName: 'Istanbul & Cappadocia, Türkiye',
      category: 'international',
      subCategory: 'Cultural & Scenic',
      duration: '7 Days / 6 Nights (Customizable)',
      departureCity: 'Islamabad / Lahore / Karachi',
      hotelCategory: 'Boutique or 4-Star/5-Star city stays',
      flightDetails: 'International + domestic Istanbul–Cappadocia options',
      transportArrangements: 'Airport transfers & guided regional tours',
      visaAssistance: 'Türkiye visa checklist & appointment guidance',
      travelDates: 'Spring, Summer & Autumn departures',
      priceText: 'Request a Quote',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Istanbul & Cappadocia stay planning',
        'Airport & intercity flight coordination',
        'Bosphorus cruise & heritage sightseeing options'
      ],
      exclusions: [
        'Visa embassy/VFS charges',
        'Optional hot-air balloon activity (weather dependent)',
        'Personal meals & tips'
      ],
      featured: true,
      summary:
        'Experience Istanbul’s historic peninsula and Bosphorus strait paired with Cappadocia’s dramatic valleys.'
    },
    {
      id: 'pkg-azerbaijan-baku',
      slug: 'azerbaijan-baku-gabala-explorer',
      name: 'Azerbaijan Baku & Gabala Explorer',
      destinationSlug: 'azerbaijan-tour-packages',
      destinationName: 'Baku & Gabala, Azerbaijan',
      category: 'international',
      subCategory: 'Short International Break',
      duration: '5 Days / 4 Nights (Customizable)',
      departureCity: 'Islamabad / Lahore / Karachi',
      hotelCategory: 'Central Baku stays per budget',
      flightDetails: 'Direct or connecting flights quoted on request',
      transportArrangements: 'Private airport transfers & Caucasus day excursions',
      visaAssistance: 'Azerbaijan e-Visa guidance for eligible passports',
      travelDates: 'Year-round departures',
      priceText: 'Contact for Price',
      availabilityStatus: 'Inquiry Open',
      includedServices: ['Hotel stay coordination', 'Baku city, Absheron & Gabala tour itinerary', 'Airport transfers'],
      exclusions: ['Government e-Visa fee', 'Cable car tickets unless included in final quote', 'Personal dining'],
      featured: false,
      summary: 'Explore Baku Old City, Caspian waterfront, and the Caucasus mountains of Gabala in one streamlined itinerary.'
    },
    {
      id: 'pkg-malaysia-getaway',
      slug: 'malaysia-kuala-lumpur-langkawi',
      name: 'Malaysia Kuala Lumpur & Langkawi',
      destinationSlug: 'malaysia-tour-packages',
      destinationName: 'Kuala Lumpur & Langkawi, Malaysia',
      category: 'international',
      subCategory: 'Family & Honeymoon',
      duration: '6 Days / 5 Nights (Customizable)',
      departureCity: 'Islamabad / Lahore / Karachi',
      hotelCategory: 'City & beach resort combinations',
      flightDetails: 'International + domestic sector options',
      transportArrangements: 'Airport transfers & guided day trips',
      visaAssistance: 'Malaysia e-Visa / arrival card guidance',
      travelDates: 'Year-round',
      priceText: 'Request a Quote',
      availabilityStatus: 'Inquiry Open',
      includedServices: [
        'Kuala Lumpur & Langkawi itinerary planning',
        'Genting Highlands cable car day excursion',
        'Airport pickup & drop-off'
      ],
      exclusions: ['Tourism tax at hotels', 'Personal expenses & meals'],
      featured: false,
      summary: 'Vibrant city culture in Kuala Lumpur paired with cool Genting Highlands and relaxing Langkawi beaches.'
    }
  ],
  visaCountries: [
    {
      id: 'visa-saudi',
      country: 'Saudi Arabia',
      slug: 'saudi-arabia',
      urlSlug: 'saudi-arabia-visa-for-pakistani-citizens',
      seoTitle: 'Saudi Arabia & Umrah Visa Guidance for Pakistani Citizens | MJ Travel & Tours',
      seoDescription:
        'General Saudi Arabia and Umrah visa document checklist, official Saudi MOFA links, and application steps for Pakistani travelers.',
      visaTypes: ['Umrah Visa', 'Tourist e-Visa (for eligible nationalities/permit holders)', 'Family Visit / Transit Visa'],
      documentChecklist: [
        'Valid Pakistani passport with at least 6 months validity beyond travel date',
        'Recent passport-size photographs meeting official specifications',
        'Confirmed round-trip flight itinerary and accommodation details (as required by visa type)',
        'Vaccination certificates where mandated by Saudi health authorities'
      ],
      applicationProcess: [
        'Determine eligibility for e-Visa, transit visa, or authorized Umrah/embassy visa channel.',
        'Prepare passport bio page, photos, and supporting travel bookings.',
        'Submit through official Saudi visa portals or an authorized Umrah operator.',
        'Verify official digital issuance before final travel departure.'
      ],
      estimatedProcessingTime: 'Varies by visa category and season; verify current timelines on Saudi MOFA portals',
      visaFeeNote: 'Official government & mandatory medical insurance fees depend on visa category.',
      officialPortalLabel: 'Saudi Ministry of Foreign Affairs Visa Platform',
      officialPortalUrl: 'https://visa.mofa.gov.sa/',
      lastVerifiedDate: '2026-12-03',
      notes: 'Umrah visa issuance and entry rules are governed by Saudi Ministry of Hajj and Umrah regulations.'
    },
    {
      id: 'visa-uae',
      country: 'United Arab Emirates (Dubai)',
      slug: 'united-arabia-emirates',
      urlSlug: 'uae-visa-for-pakistani-citizens',
      seoTitle: 'Dubai & UAE Visa Information for Pakistani Citizens | MJ Travel & Tours',
      seoDescription:
        'UAE and Dubai visa document checklist, application process, and official UAE government portal reference for Pakistani citizens.',
      visaTypes: ['30-Day / 60-Day Tourist Visa', 'Transit Visa', 'Multiple-Entry Tourist Visa'],
      documentChecklist: [
        'Pakistani passport valid for at least 6 months from entry date',
        'Clear color passport bio-page scan and white-background photograph',
        'Confirmed return air ticket and hotel reservation or UAE host details',
        'CNIC copy and additional financial/supporting documents where requested by UAE authorities'
      ],
      applicationProcess: [
        'Confirm current pre-arranged UAE tourist visa eligibility and sponsor requirements.',
        'Submit clear scans through an authorized airline, hotel, or UAE immigration sponsor.',
        'Receive electronic visa PDF upon approval and carry printed copies alongside confirmed return tickets.'
      ],
      estimatedProcessingTime: 'Depends on UAE immigration review and seasonal volume; apply well ahead of travel',
      visaFeeNote: 'Fees vary by stay duration, single vs. multiple entry, and official sponsor channel.',
      officialPortalLabel: 'UAE Government Official Visa Information',
      officialPortalUrl: 'https://u.ae/en/information-and-services/visa-and-emirates-id',
      lastVerifiedDate: '2026-12-03',
      notes: 'Immigration approval and processing duration remain solely at the discretion of UAE authorities.'
    },
    {
      id: 'visa-turkey',
      country: 'Türkiye (Turkey)',
      slug: 'turkey',
      urlSlug: 'turkey-visa-for-pakistani-citizens',
      seoTitle: 'Turkey Visa Requirements for Pakistani Citizens | MJ Travel & Tours',
      seoDescription:
        'General Türkiye visa requirements, document checklist, conditional e-Visa notes, and official Turkish portal links for Pakistani travelers.',
      visaTypes: ['Sticker Tourist Visa (Authorized VAC / Embassy)', 'Conditional e-Visa (only if holding valid supporting visa/permit)'],
      documentChecklist: [
        'Passport valid at least 6 months beyond intended stay',
        'Biometric photographs and completed visa application form',
        'Personal/company bank statements, employment/business proof, and travel medical insurance',
        'Confirmed hotel reservations and flight itinerary'
      ],
      applicationProcess: [
        'Verify whether you qualify for conditional Turkish e-Visa (e.g. holding a valid Schengen, UK, US, or Ireland visa/residence permit) or must apply via an authorized visa application center.',
        'Compile bank statements, employment letters, Polio vaccination card (where required), and itinerary bookings.',
        'Attend appointment and submit biometrics at the authorized visa application center.'
      ],
      estimatedProcessingTime: 'Check current embassy or authorized visa application center timelines prior to booking non-refundable flights',
      visaFeeNote: 'Official visa and service center fees depend on visa category and processing channel.',
      officialPortalLabel: 'Republic of Türkiye Official e-Visa Portal',
      officialPortalUrl: 'https://www.evisa.gov.tr/en/',
      lastVerifiedDate: '2026-12-03',
      notes: 'Pakistani citizens without a qualifying third-country visa/permit generally apply for a sticker visa via authorized centers.'
    },
    {
      id: 'visa-malaysia',
      country: 'Malaysia',
      slug: 'malaysia',
      urlSlug: 'malaysia-visa-for-pakistani-citizens',
      seoTitle: 'Malaysia eVISA & MDAC Guide for Pakistani Citizens | MJ Travel & Tours',
      seoDescription:
        'Malaysia eVISA document checklist and Malaysia Digital Arrival Card (MDAC) guidance for Pakistani passport holders.',
      visaTypes: ['eVISA Tourist', 'Single/Multiple Entry Visitor Visa'],
      documentChecklist: [
        'Passport with minimum 6 months validity',
        'Recent passport photograph',
        'Confirmed return flight ticket and accommodation proof',
        'Bank statement / financial proof and Malaysia Digital Arrival Card (MDAC)'
      ],
      applicationProcess: [
        'Check current requirements on the official Immigration Department of Malaysia eVISA portal.',
        'Prepare clear scans of passport, photo, flight itinerary, and hotel booking.',
        'Complete the Malaysia Digital Arrival Card (MDAC) within the official pre-arrival window.'
      ],
      estimatedProcessingTime: 'Subject to official Immigration Department of Malaysia review',
      visaFeeNote: 'Official visa and processing fees vary per official portal tariff.',
      officialPortalLabel: 'Immigration Department of Malaysia (Official eVISA)',
      officialPortalUrl: 'https://malaysiavisa.imi.gov.my/',
      lastVerifiedDate: '2026-12-03',
      notes: 'Travelers must verify MDAC submission rules shortly before departure.'
    },
    {
      id: 'visa-thailand',
      country: 'Thailand',
      slug: 'thailand',
      urlSlug: 'thailand-visa-for-pakistani-citizens',
      seoTitle: 'Thailand Tourist Visa Guide for Pakistani Citizens | MJ Travel & Tours',
      seoDescription:
        'Thailand visa checklist, embassy application guidance, and official Thai e-Visa portal link for Pakistani travelers.',
      visaTypes: ['Tourist Visa (TR)', 'Thailand e-Visa (where rolled out for jurisdiction)'],
      documentChecklist: [
        'Passport valid for at least 6 months',
        'Recent photograph and completed application form',
        'Personal bank statement showing sufficient travel funds',
        'Confirmed round-trip flight and hotel bookings'
      ],
      applicationProcess: [
        'Check Royal Thai Embassy Islamabad / Consulate Karachi or Thai e-Visa portal rules.',
        'Compile certified bank statements, employment/business documents, and travel bookings.',
        'Submit through the designated official portal or authorized drop-box channel.'
      ],
      estimatedProcessingTime: 'Varies by Royal Thai Embassy / Consulate workload and season',
      visaFeeNote: 'Fees depend on single/multiple entry and current embassy schedules.',
      officialPortalLabel: 'Official Thailand e-Visa Portal',
      officialPortalUrl: 'https://www.thaievisa.go.th/',
      lastVerifiedDate: '2026-12-03',
      notes: 'Requirements can differ between embassy and consulate jurisdictions; verify before submission.'
    },
    {
      id: 'visa-azerbaijan',
      country: 'Azerbaijan',
      slug: 'azerbaijan',
      urlSlug: 'azerbaijan-visa-for-pakistani-citizens',
      seoTitle: 'Azerbaijan ASAN e-Visa Guide for Pakistani Citizens | MJ Travel & Tours',
      seoDescription:
        'Step-by-step Azerbaijan ASAN e-Visa checklist and official evisa.gov.az reference for Pakistani passport holders.',
      visaTypes: ['ASAN e-Visa (Standard or Urgent)', 'Embassy Tourist Visa'],
      documentChecklist: [
        'Passport valid for at least 3 months beyond the validity period of the e-Visa',
        'Clear scanned passport bio-data page',
        'Valid email address for digital visa delivery'
      ],
      applicationProcess: [
        'Verify Pakistani passport eligibility on the official ASAN Visa portal.',
        'Complete the online application form accurately matching passport details.',
        'Download and print the electronic visa once issued.'
      ],
      estimatedProcessingTime: 'Standard and urgent processing windows displayed on the official ASAN portal',
      visaFeeNote: 'Official portal fee applies; varies between standard and urgent processing.',
      officialPortalLabel: 'Republic of Azerbaijan Official ASAN Visa Portal',
      officialPortalUrl: 'https://evisa.gov.az/en/',
      lastVerifiedDate: '2026-12-03',
      notes: 'Stays exceeding 15 days may require local place-of-stay registration per Azerbaijan immigration rules.'
    },
    {
      id: 'visa-schengen',
      country: 'Europe (Schengen Area)',
      slug: 'europe-schengen',
      urlSlug: 'schengen-visa-for-pakistani-citizens',
      seoTitle: 'Schengen Visa Information for Pakistani Citizens | MJ Travel & Tours',
      seoDescription:
        'Schengen short-stay tourist visa document checklist, insurance rules, and official EU policy guidance for travelers from Pakistan.',
      visaTypes: ['Short-Stay Schengen Tourist Visa (Type C)'],
      documentChecklist: [
        'Passport issued within the last 10 years with at least 3 months validity past planned Schengen departure',
        'Schengen-compliant travel medical insurance (minimum EUR 30,000 coverage)',
        'Proof of financial means (personal bank statements, tax/NTN & employment/business proof)',
        'Flight itinerary, hotel reservations, and day-by-day travel plan'
      ],
      applicationProcess: [
        'Identify the main destination Schengen state (longest stay) or first port of entry if stays are equal.',
        'Book an appointment at the official embassy or authorized visa application center (VFS / TLS / BLS).',
        'Attend biometrics appointment with complete original and copied supporting documents.'
      ],
      estimatedProcessingTime: 'Typically 15+ calendar days after submission; up to 45 days in peak seasons',
      visaFeeNote: 'Official Schengen visa fees and VAC service fees apply per EU regulations.',
      officialPortalLabel: 'European Commission Schengen Visa Policy',
      officialPortalUrl: 'https://home-affairs.ec.europa.eu/policies/schengen/visa-policy_en',
      lastVerifiedDate: '2026-12-03',
      notes: 'Start preparing documents 8–12 weeks ahead, as appointment slots fill quickly.'
    }
  ],
  visaFaqs: [
    {
      id: 'faq-1',
      question: 'How can Pakistani citizens apply for a tourist visa?',
      answer:
        'First check whether your destination offers an online e-Visa (such as Azerbaijan or Malaysia) or requires an embassy/visa-center appointment (such as Schengen countries or Türkiye). Prepare a valid passport (6+ months validity), bank statements, employment proof, and itinerary bookings, then apply directly through the official government portal or authorized center.'
    },
    {
      id: 'faq-2',
      question: 'Does MJ Travel & Tours guarantee visa approval?',
      answer:
        'No. No travel agency can guarantee visa approval. Final visa decisions, processing durations, and additional document requests are determined exclusively by the relevant embassy, consulate, or immigration authority.'
    },
    {
      id: 'faq-3',
      question: 'What documents are commonly required for international travel from Pakistan?',
      answer:
        'Most destinations ask for a machine-readable Pakistani passport valid for at least 6 months, CNIC copy, recent photographs, confirmed return flight itinerary, hotel reservation, bank statement/income proof, and applicable travel insurance or vaccination certificates.'
    },
    {
      id: 'faq-4',
      question: 'Why are visa fees and processing times listed as estimates?',
      answer:
        'Embassies and immigration portals revise fee schedules, currency equivalents, and review times without prior notice. Always verify current figures on the official portal right before submitting.'
    }
  ],
  articles: [
    {
      id: 'art-best-places-pakistan',
      slug: 'best-places-to-visit-in-pakistan',
      title: 'Best Places to Visit in Pakistan: Regions, Seasons & Family Route Planning',
      seoTitle: 'Best Places to Visit in Pakistan – Travel Guide | MJ Travel & Tours',
      seoDescription:
        'Discover the best places to visit in Pakistan including Hunza, Skardu, Swat, Naran Kaghan, Neelum Valley, Murree, and Fairy Meadows with seasonal timing.',
      category: 'Pakistan Destinations',
      directAnswer:
        'Northern Pakistan’s top destinations—Hunza, Skardu, Swat, Naran Kaghan, Neelum Valley, Murree, and Fairy Meadows—offer distinct seasonal windows between April and October, with Murree and Malam Jabba also accessible for winter snow.',
      summary:
        'Compare Pakistan’s most popular mountain valleys by road access, flight availability, family suitability, and ideal travel months.',
      authorName: 'MJ Travel & Tours Editorial Desk',
      authorRole: 'Domestic Itinerary & Route Planning Team',
      reviewerName: 'MJ Travel & Tours Senior Travel Desk',
      publishedAt: '2026-11-18',
      updatedAt: '2026-12-03',
      readingTime: '6 min read',
      sections: [
        {
          heading: 'Choosing the Right Northern Valley for Your Group',
          paragraphs: [
            'Pakistan’s northern regions span very different elevations and road conditions. Families traveling with elders or young children benefit most from motorway-linked valleys such as Swat, Murree Galiyat, or flight-accessible Skardu and Gilgit.',
            'Active travelers seeking glacier viewpoints and high-altitude passes gravitate toward Upper Hunza, Deosai Plains in Skardu, and the guided trek to Fairy Meadows beneath Nanga Parbat.'
          ]
        },
        {
          heading: 'Recommended Seasonal Windows Across Pakistan',
          paragraphs: [
            'Spring (April–May) brings apricot and cherry blossoms to Hunza and mild greenery to Swat and Neelum Valley. Peak summer (June–August) opens high mountain passes like Babusar Top and Deosai National Park, while October transforms Karakoram valleys into golden autumn landscapes.'
          ],
          bullets: [
            'Short 2–3 day breaks from Islamabad: Murree, Nathia Gali, Ayubia, or Malam Jabba',
            'Summer family holidays (3–5 days): Naran Kaghan, Swat Kalam, or Neelum Valley',
            'Flagship Karakoram trips (5–7 days): Hunza Valley, Gilgit Naltar, and Skardu Baltistan'
          ]
        }
      ],
      comparisonTable: {
        caption: 'Quick Comparison of Major Northern Pakistan Destinations',
        headers: ['Destination', 'Best Window', 'Access from Islamabad', 'Ideal Trip Length'],
        rows: [
          ['Hunza Valley', 'April – October', 'Road (KKH/Babusar) or Gilgit Flight', '5 – 7 Days'],
          ['Skardu & Baltistan', 'May – October', 'Skardu Flight or S-1 Highway', '5 – 6 Days'],
          ['Naran & Kaghan', 'May – September', '5–6 hrs via Hazara Motorway', '3 – 4 Days'],
          ['Swat & Kalam', 'April – Oct (Snow: Dec–Feb)', '3.5–6 hrs via Swat Expressway', '3 – 5 Days'],
          ['Neelum Valley', 'April – October', 'Road via Muzaffarabad', '3 – 5 Days'],
          ['Fairy Meadows', 'May – September', 'Road to Raikot + 4x4 Jeep + Trek', '4 – 5 Days']
        ]
      },
      sources: [
        { label: 'Pakistan Tourism Development Corporation (PTDC)', url: 'https://tourism.gov.pk/' }
      ],
      relatedDestinationSlugs: ['hunza-tour-packages', 'skardu-tour-packages', 'swat-tour-packages'],
      relatedServicePath: '/domestic-tours',
      relatedServiceLabel: 'Explore Pakistan Domestic Tours'
    },
    {
      id: 'art-hunza-guide',
      slug: 'hunza-travel-guide',
      title: 'Hunza Travel Guide: Routes, Weather, Forts & Planning Tips',
      seoTitle: 'Hunza Travel Guide – Best Time, Routes & Cost Factors | MJ Travel & Tours',
      seoDescription:
        'Practical Hunza travel guide covering Karakoram Highway vs. Babusar Top routes, Gilgit flights, Karimabad hotels, and what drives Hunza tour costs.',
      category: 'Pakistan Destinations',
      directAnswer:
        'The best way to plan a Hunza trip is to allow 5 to 7 days by road from Islamabad (or 4 to 5 days via Gilgit flights), traveling between April and October for clear Karakoram views and open Upper Hunza highways.',
      summary:
        'A route-by-route breakdown of traveling to Hunza Valley from Islamabad, Lahore, or Karachi with realistic pacing advice.',
      authorName: 'MJ Travel & Tours Editorial Desk',
      authorRole: 'Northern Pakistan Route Planners',
      reviewerName: 'MJ Travel & Tours Senior Travel Desk',
      publishedAt: '2026-11-20',
      updatedAt: '2026-12-03',
      readingTime: '5 min read',
      sections: [
        {
          heading: 'Road Routes vs. Flying to Gilgit',
          paragraphs: [
            'During summer (typically June to October), driving via the Hazara Motorway, Naran, and Babusar Top is shorter and visually dramatic. Outside summer, when Babusar Pass closes for snow, the all-weather Karakoram Highway via Besham and Dasu remains open.',
            'Travelers short on leave or traveling with elderly parents can fly from Islamabad to Gilgit Airport and continue two hours north to Karimabad.'
          ]
        },
        {
          heading: 'What Determines Hunza Tour Costs?',
          paragraphs: [
            'Rather than relying on fixed generic figures, understand the four variables that drive your Hunza trip budget: private vs. shared group transport, Gilgit airfare vs. overland vehicle, hotel category (standard guesthouse vs. panoramic Karimabad lodge), and peak summer vs. shoulder-season dates.'
          ]
        }
      ],
      sources: [{ label: 'National Highway Authority Pakistan (NHA)', url: 'https://nha.gov.pk/' }],
      relatedDestinationSlugs: ['hunza-tour-packages', 'gilgit-tour-packages'],
      relatedServicePath: '/domestic-tours/hunza-tour-packages',
      relatedServiceLabel: 'View Hunza Tour Packages'
    },
    {
      id: 'art-skardu-guide',
      slug: 'skardu-travel-guide',
      title: 'Skardu Travel Guide: Kachura Lakes, Shigar & Deosai Planning',
      seoTitle: 'Skardu Travel Guide – Flights, Days Needed & Deosai Season | MJ Travel & Tours',
      seoDescription:
        'Everything you need to plan Skardu & Baltistan: how many days are required, Skardu flight buffer advice, Shigar Fort, and Deosai season.',
      category: 'Pakistan Destinations',
      directAnswer:
        'Allow 5 days for a flight-based Skardu itinerary and 6 to 7 days by road from Islamabad, keeping one flexible buffer day in case mountain weather delays Skardu flights.',
      summary:
        'Practical guidance for combining Upper Kachura Lake, Shigar, Katpana Cold Desert, and seasonal Deosai Plateau.',
      authorName: 'MJ Travel & Tours Editorial Desk',
      authorRole: 'Northern Pakistan Route Planners',
      reviewerName: 'MJ Travel & Tours Senior Travel Desk',
      publishedAt: '2026-11-22',
      updatedAt: '2026-12-03',
      readingTime: '5 min read',
      sections: [
        {
          heading: 'Balancing Flight Convenience with Mountain Weather',
          paragraphs: [
            'Direct flights between Islamabad and Skardu Airport turn a two-day mountain drive into a one-hour scenic flight over Nanga Parbat. Because visual flight rules depend on clear skies, building a buffer day before your return international or work commitments keeps your schedule stress-free.'
          ]
        },
        {
          heading: 'Must-See Areas Around Skardu',
          paragraphs: [
            'Divide your stay logically: spend a day around Upper and Lower Kachura Lakes, one day in Shigar Valley and Katpana Cold Desert, and one full-day 4x4 trip either across Deosai National Park (July–September) or east toward Manthoka Waterfall and Khaplu.'
          ]
        }
      ],
      sources: [{ label: 'Pakistan Meteorological Department', url: 'https://www.pmd.gov.pk/' }],
      relatedDestinationSlugs: ['skardu-tour-packages', 'hunza-tour-packages'],
      relatedServicePath: '/domestic-tours/skardu-tour-packages',
      relatedServiceLabel: 'View Skardu Tour Packages'
    },
    {
      id: 'art-northern-areas-guide',
      slug: 'pakistan-northern-areas-travel-guide',
      title: 'Pakistan Northern Areas Travel Guide: Packing, Networks & Road Safety',
      seoTitle: 'Pakistan Northern Areas Travel Guide | MJ Travel & Tours',
      seoDescription:
        'Essential preparation for traveling to Northern Pakistan: mobile networks (SCOM), cash vs. ATMs, clothing layers, and family pacing.',
      category: 'Pakistan Destinations',
      directAnswer:
        'Successful Northern Pakistan trips depend on early morning departures, carrying adequate cash alongside SCOM connectivity in Gilgit-Baltistan, and packing warm layers regardless of summer temperatures in Islamabad or Lahore.',
      summary: 'Field-tested preparation notes for families and overseas visitors exploring northern valleys.',
      authorName: 'MJ Travel & Tours Editorial Desk',
      authorRole: 'Domestic Operations Team',
      reviewerName: 'MJ Travel & Tours Senior Travel Desk',
      publishedAt: '2026-11-24',
      updatedAt: '2026-12-03',
      readingTime: '5 min read',
      sections: [
        {
          heading: 'Connectivity, Cash & Road Timing',
          paragraphs: [
            'Standard cellular networks often lose coverage beyond Chilas; SCOM SIM cards (available in Gilgit and Skardu) offer the widest local coverage across Gilgit-Baltistan. Carry sufficient cash in smaller denominations because ATMs in remote valleys can experience downtime.',
            'Start mountain drives early in the morning to enjoy clear daylight views and avoid late-evening mountain driving.'
          ]
        }
      ],
      sources: [{ label: 'Pakistan Tourism Development Corporation (PTDC)', url: 'https://tourism.gov.pk/' }],
      relatedDestinationSlugs: ['hunza-tour-packages', 'skardu-tour-packages', 'naran-kaghan-tour-packages'],
      relatedServicePath: '/domestic-tours',
      relatedServiceLabel: 'Browse All Northern Tours'
    },
    {
      id: 'art-umrah-prep',
      slug: 'umrah-preparation-guide-for-pakistani-travelers',
      title: 'Umrah Preparation Guide for Pakistani Travelers: Visas, Nusuk & Stay Planning',
      seoTitle: 'Umrah Preparation Guide for Pakistani Travelers | MJ Travel & Tours',
      seoDescription:
        'Step-by-step Umrah planning guide from Islamabad, Lahore, and Karachi covering visa coordination, hotel tiers, Haramain transfers, and official regulations.',
      category: 'Umrah Planning',
      directAnswer:
        'Pakistani pilgrims preparing for Umrah should confirm passport validity (at least 6 months), coordinate visa and accommodation arrangements well ahead of peak Islamic months, and review current Saudi Nusuk app guidelines before departure.',
      summary:
        'Clear, respectful pre-departure guide for individuals and families departing from Pakistan.',
      authorName: 'MJ Travel & Tours Editorial Desk',
      authorRole: 'Umrah Coordination Desk',
      reviewerName: 'MJ Travel & Tours Senior Travel Desk',
      publishedAt: '2026-11-25',
      updatedAt: '2026-12-03',
      readingTime: '6 min read',
      sections: [
        {
          heading: 'Understanding Umrah Package Components',
          paragraphs: [
            'A transparent Umrah package clearly separates four pillars: visa coordination, round-trip flights from your departure city (Islamabad, Lahore, Karachi, Peshawar, or Faisalabad), hotel category and distance in Makkah and Madinah, and ground transport between Jeddah, Makkah, and Madinah.'
          ]
        },
        {
          heading: 'Planning for Elders & Families',
          paragraphs: [
            'When traveling with elderly parents or children, prioritize shorter walking distances to Masjid al-Haram and Al-Masjid an-Nabawi, private family vehicles instead of waiting for group buses, and direct flights when available.'
          ]
        }
      ],
      sources: [
        { label: 'Saudi Ministry of Hajj and Umrah (Nusuk)', url: 'https://www.nusuk.sa/' },
        { label: 'Saudi MOFA Visa Platform', url: 'https://visa.mofa.gov.sa/' }
      ],
      relatedDestinationSlugs: ['makkah', 'madinah'],
      relatedServicePath: '/umrah-packages',
      relatedServiceLabel: 'Explore Umrah Packages'
    },
    {
      id: 'art-umrah-packing',
      slug: 'umrah-packing-checklist',
      title: 'Umrah Packing Checklist for Men, Women & Families',
      seoTitle: 'Complete Umrah Packing Checklist | MJ Travel & Tours',
      seoDescription:
        'Practical Umrah packing checklist covering Ihram essentials, comfortable footwear, modest clothing, medications, and travel documents.',
      category: 'Umrah Planning',
      directAnswer:
        'Pack two sets of unstitched Ihram (for men), breathable modest clothing, broken-in walking sandals, unscented personal care items for Ihram state, prescription medications, and digital plus printed copies of your passport and visa.',
      summary: 'A concise, distraction-free packing list so you stay focused on worship.',
      authorName: 'MJ Travel & Tours Editorial Desk',
      authorRole: 'Umrah Coordination Desk',
      reviewerName: 'MJ Travel & Tours Senior Travel Desk',
      publishedAt: '2026-11-26',
      updatedAt: '2026-12-03',
      readingTime: '4 min read',
      sections: [
        {
          heading: 'Essential Documents & Worship Items',
          paragraphs: ['Keep essential documents accessible in a secure neck pouch or cabin bag throughout transit.'],
          bullets: [
            'Original passport (6+ months validity), visa copy, and confirmed hotel/flight printout',
            'Two Ihram sets, Ihram belt, and safety pins (for men); modest breathable abayas and scarves (for women)',
            'Unscented soap, lip balm, and moisturizer during Ihram',
            'Well-cushioned open sandals, shoe drawstring bag for Masjid entry, and reusable water bottle'
          ]
        }
      ],
      sources: [{ label: 'Nusuk Official Pilgrim Guide', url: 'https://www.nusuk.sa/' }],
      relatedDestinationSlugs: ['makkah', 'madinah'],
      relatedServicePath: '/umrah-packages/family-umrah',
      relatedServiceLabel: 'View Family Umrah Options'
    },
    {
      id: 'art-intl-checklist',
      slug: 'international-travel-checklist-for-pakistanis',
      title: 'International Travel Checklist for Pakistanis: Documents, Currency & Airport Prep',
      seoTitle: 'International Travel Checklist for Pakistani Citizens | MJ Travel & Tours',
      seoDescription:
        'Pre-departure international travel checklist for Pakistani passport holders: passport validity, visa printouts, travel insurance, and airport tips.',
      category: 'International Travel',
      directAnswer:
        'Before flying abroad from Pakistan, verify 6-month passport validity, carry printed copies of your visa, return flight, and hotel bookings, check destination arrival cards (such as Malaysia MDAC or Maldives IMUGA), and confirm luggage and forex limits.',
      summary: 'Avoid airport surprises with a verified pre-flight verification routine.',
      authorName: 'MJ Travel & Tours Editorial Desk',
      authorRole: 'International Holidays & Visa Desk',
      reviewerName: 'MJ Travel & Tours Senior Travel Desk',
      publishedAt: '2026-11-27',
      updatedAt: '2026-12-03',
      readingTime: '5 min read',
      sections: [
        {
          heading: 'Immigration & Pre-Arrival Digital Forms',
          paragraphs: [
            'Several countries now enforce mandatory online arrival declarations days before departure alongside visas. Always check the official immigration portal of your destination 72 hours before boarding.'
          ],
          bullets: [
            'Verify 6-month passport validity and blank visa pages',
            'Carry printed hotel confirmations, return tickets, and travel insurance policy',
            'Activate international roaming or pre-arrange eSIM / local SIM arrival pickup',
            'Check official State Bank / customs currency rules before departure'
          ]
        }
      ],
      sources: [{ label: 'Directorate General of Immigration & Passports Pakistan', url: 'https://dgip.gov.pk/' }],
      relatedDestinationSlugs: ['dubai-tour-packages', 'turkey-tour-packages', 'malaysia-tour-packages'],
      relatedServicePath: '/international-tours',
      relatedServiceLabel: 'Explore International Tours'
    },
    {
      id: 'art-visa-guides',
      slug: 'visa-application-guides-pakistan',
      title: 'Visa Application Guides for Pakistani Citizens: Avoiding Common File Errors',
      seoTitle: 'Visa Application Guide for Pakistani Citizens | MJ Travel & Tours',
      seoDescription:
        'Learn how Pakistani travelers prepare stronger tourist visa applications for UAE, Türkiye, Malaysia, Thailand, Azerbaijan, and Schengen states.',
      category: 'Visa Guides',
      directAnswer:
        'Strong visa files rely on consistent documentation: matching dates across flights, hotels, and leave letters, transparent bank statements showing steady personal or business income, and applying early through official channels.',
      summary: 'Practical document-preparation principles based on official embassy checklists.',
      authorName: 'MJ Travel & Tours Editorial Desk',
      authorRole: 'Visa Information Desk',
      reviewerName: 'MJ Travel & Tours Senior Travel Desk',
      publishedAt: '2026-11-28',
      updatedAt: '2026-12-03',
      readingTime: '5 min read',
      sections: [
        {
          heading: 'Core Principles Across All Embassies',
          paragraphs: [
            'Embassy officers evaluate clarity and consistency. Ensure your bank account maintenance certificate, recent 6-month statement, NTN/tax returns or employment letter, and cover letter align smoothly with your requested travel dates.',
            'Remember that requirements and fees can change without notice, and final decisions always rest with the relevant embassy or immigration authority.'
          ]
        }
      ],
      sources: [
        { label: 'European Commission Schengen Visa Policy', url: 'https://home-affairs.ec.europa.eu/policies/schengen/visa-policy_en' },
        { label: 'Republic of Türkiye Official e-Visa Portal', url: 'https://www.evisa.gov.tr/en/' }
      ],
      relatedDestinationSlugs: ['dubai-tour-packages', 'turkey-tour-packages', 'europe-tour-packages'],
      relatedServicePath: '/visa-information',
      relatedServiceLabel: 'View Country Visa Guides'
    },
    {
      id: 'art-dubai-families',
      slug: 'dubai-travel-guide-for-pakistani-families',
      title: 'Dubai Travel Guide for Pakistani Families: Areas, Weather & Excursions',
      seoTitle: 'Dubai Travel Guide for Pakistani Families | MJ Travel & Tours',
      seoDescription:
        'Plan a family-friendly Dubai holiday from Pakistan: best months to visit, choosing hotel neighborhoods, desert safaris, and UAE visa guidance.',
      category: 'International Travel',
      directAnswer:
        'October through April is the most comfortable season for Pakistani families visiting Dubai, offering pleasant evenings for desert safaris, waterfront walks at Dubai Marina, and day excursions to Abu Dhabi.',
      summary: 'Helpful neighborhood and itinerary planning for Pakistani families visiting the UAE.',
      authorName: 'MJ Travel & Tours Editorial Desk',
      authorRole: 'International Holidays Desk',
      reviewerName: 'MJ Travel & Tours Senior Travel Desk',
      publishedAt: '2026-11-29',
      updatedAt: '2026-12-03',
      readingTime: '5 min read',
      sections: [
        {
          heading: 'Choosing Where to Stay in Dubai',
          paragraphs: [
            'Families prioritizing value and quick metro access often stay in Bur Dubai, Deira, or Al Barsha near Mall of the Emirates, while travelers wanting beachfront walks prefer Dubai Marina or JBR.'
          ]
        }
      ],
      sources: [{ label: 'UAE Government Official Portal', url: 'https://u.ae/en/information-and-services/visa-and-emirates-id' }],
      relatedDestinationSlugs: ['dubai-tour-packages'],
      relatedServicePath: '/international-tours/dubai-tour-packages',
      relatedServiceLabel: 'View Dubai Tour Packages'
    },
    {
      id: 'art-turkey-guide',
      slug: 'turkey-travel-guide-for-pakistani-travelers',
      title: 'Turkey Travel Guide for Pakistani Travelers: Istanbul, Cappadocia & Visas',
      seoTitle: 'Turkey Travel Guide for Pakistani Travelers | MJ Travel & Tours',
      seoDescription:
        'Plan Istanbul and Cappadocia holidays from Pakistan with domestic flight advice, seasonal weather notes, and Türkiye visa guidance.',
      category: 'International Travel',
      directAnswer:
        'A 6 to 8 day Türkiye itinerary pairing 3–4 nights in Istanbul with 2–3 nights in Cappadocia via domestic flights offers the best balance for Pakistani travelers visiting in spring (April–June) or autumn (September–November).',
      summary: 'Itinerary pacing, internal flight tips, and visa reminders for Türkiye.',
      authorName: 'MJ Travel & Tours Editorial Desk',
      authorRole: 'International Holidays Desk',
      reviewerName: 'MJ Travel & Tours Senior Travel Desk',
      publishedAt: '2026-12-01',
      updatedAt: '2026-12-03',
      readingTime: '5 min read',
      sections: [
        {
          heading: 'Pairing Istanbul with Cappadocia',
          paragraphs: [
            'Flying from Istanbul to Kayseri or Nevşehir Airport takes roughly 80 minutes and saves an overnight 10-hour bus journey, leaving families refreshed to explore Göreme’s valleys and Bosphorus cruises.'
          ]
        }
      ],
      sources: [{ label: 'Republic of Türkiye Official e-Visa Portal', url: 'https://www.evisa.gov.tr/en/' }],
      relatedDestinationSlugs: ['turkey-tour-packages'],
      relatedServicePath: '/international-tours/turkey-tour-packages',
      relatedServiceLabel: 'View Turkey Tour Packages'
    }
  ],
  aeoQuestions: [
    {
      id: 'aeo-hunza-cost',
      question: 'How much does a Hunza tour cost?',
      category: 'Domestic Tours',
      directAnswer:
        'Hunza tour pricing is not fixed because total cost depends on four key variables: departure city (road from Islamabad/Lahore vs. flights from Karachi), transport type (private SUV/van vs. shared group coach), hotel tier (standard vs. luxury lodges), and travel season (peak summer vs. spring/autumn).',
      details: [
        'Private family tours are quoted per vehicle and room count, whereas shared departures split transport costs.',
        'Adding Islamabad–Gilgit domestic airfare or Khunjerab Pass day excursions adjusts the final quote.',
        'Request a live quote with your travel dates and group size so MJ Travel & Tours can share verified current rates.'
      ],
      relatedLinkLabel: 'View Hunza Tour Options',
      relatedLinkPath: '/domestic-tours/hunza-tour-packages'
    },
    {
      id: 'aeo-hunza-best-time',
      question: 'What is the best time to visit Hunza?',
      category: 'Domestic Tours',
      directAnswer:
        'The best time to visit Hunza Valley is April to October: April–May features spring apricot blossoms, June–August offers comfortable summer weather and open Babusar and Khunjerab mountain passes, and October delivers famous golden autumn foliage.',
      details: [
        'Winter (December–February) brings freezing temperatures and road closures at Babusar Pass, though the Karakoram Highway via Besham remains the main corridor.',
        'Families seeking open Attabad Lake boating and full Upper Hunza access usually prefer May through October.'
      ],
      relatedLinkLabel: 'Explore Hunza Seasonal Guide',
      relatedLinkPath: '/blog/hunza-travel-guide'
    },
    {
      id: 'aeo-skardu-days',
      question: 'How many days are required for a Skardu tour?',
      category: 'Domestic Tours',
      directAnswer:
        'A Skardu tour typically requires 5 days when flying from Islamabad to Skardu Airport, or 6 to 7 days when traveling overland by road via the Juglot–Skardu Highway.',
      details: [
        'Five days covers Upper and Lower Kachura Lakes, Shigar Valley & Fort, Katpana Cold Desert, and either Deosai Plains (July–September) or Manthoka/Khaplu.',
        'Because Skardu flights depend on clear mountain visibility, adding one buffer day before fixed onward commitments is strongly recommended.'
      ],
      relatedLinkLabel: 'View Skardu Itinerary Details',
      relatedLinkPath: '/domestic-tours/skardu-tour-packages'
    },
    {
      id: 'aeo-umrah-included',
      question: 'What is included in an Umrah package?',
      category: 'Umrah',
      directAnswer:
        'A full Umrah package typically coordinates four core components: Umrah visa processing assistance, confirmed hotel stays in Makkah and Madinah, round-trip flights from your chosen departure city, and ground transfers between Jeddah/Madinah airports and both holy cities.',
      details: [
        'Hotel category, distance from Masjid al-Haram or Al-Masjid an-Nabawi, and meal plans vary across Economy, Standard, Premium, and Family tiers.',
        'Optional guided Ziyarat visits and Haramain High-Speed Rail tickets can be included in customized proposals.'
      ],
      relatedLinkLabel: 'Compare Umrah Package Tiers',
      relatedLinkPath: '/umrah-packages'
    },
    {
      id: 'aeo-pakistani-visa',
      question: 'How can Pakistani citizens apply for a visa?',
      category: 'Visas & Documents',
      directAnswer:
        'Pakistani citizens apply either online through official government e-Visa platforms (for eligible countries like Azerbaijan or Malaysia) or by submitting documents and biometrics at an authorized visa application center (such as VFS/TLS/BLS) for embassies like Schengen states or Türkiye.',
      details: [
        'Always verify current nationality requirements on the destination country’s official immigration or embassy portal before booking non-refundable travel.',
        'No agency can guarantee visa approval—final decisions rest strictly with the relevant embassy or immigration authority.'
      ],
      relatedLinkLabel: 'Read Country Visa Guides',
      relatedLinkPath: '/visa-information',
      sourceNote: 'Official embassy & government portals linked per country on our Visa Information page.'
    },
    {
      id: 'aeo-intl-documents',
      question: 'What documents are required for international travel?',
      category: 'Visas & Documents',
      directAnswer:
        'International travelers from Pakistan generally require a valid passport (at least 6 months validity beyond return), an approved visa or entry permit where applicable, printed return flight and hotel confirmations, and destination-specific health or arrival forms.',
      details: [
        'For visa applications, embassies commonly request recent 6-month bank statements, employment or business registration/NTN records, and compliant travel medical insurance.',
        'Destinations like Malaysia (MDAC) and Maldives (IMUGA) also require online pre-arrival declarations shortly before departure.'
      ],
      relatedLinkLabel: 'International Travel Checklist',
      relatedLinkPath: '/blog/international-travel-checklist-for-pakistanis'
    },
    {
      id: 'aeo-book-pakistan',
      question: 'How can I book a tour package from Pakistan?',
      category: 'Booking & Planning',
      directAnswer:
        'To book a tour package with MJ Travel & Tours, submit your destination, preferred travel dates, departure city (Islamabad, Lahore, Karachi, Peshawar, or custom), and traveler count via our inquiry form or WhatsApp desk to receive a verified custom quote before confirming.',
      details: [
        'Step 1: Send your travel preferences through any package or contact form on mjtravelandtours.com.',
        'Step 2: Receive a transparent written itinerary checking live hotel, transport, and flight availability.',
        'Step 3: Review our Booking, Cancellation & Refund Policy and confirm your booking in writing.'
      ],
      relatedLinkLabel: 'Request a Custom Quote',
      relatedLinkPath: '/contact#inquiry-form'
    }
  ]
};
