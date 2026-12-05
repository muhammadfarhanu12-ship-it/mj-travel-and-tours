import { ArrowRight, Calendar, Compass } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { PackageCard } from '../components/PackageCard.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import type { TourPackage } from '../types/travel.ts';

const TOUR_STYLES = [
  {
    title: 'Customized Family Tours',
    description: 'Paced itineraries with comfortable family transport, connecting rooms, and flexible meal stops.'
  },
  {
    title: 'Honeymoon Tours',
    description: 'Scenic valley retreats in Hunza, Swat Kalam, and Skardu with privacy and unhurried sightseeing.'
  },
  {
    title: 'Adventure & Sightseeing Tours',
    description: '4x4 excursions to Deosai Plains, Lake Saif-ul-Malook, Mahodand Lake, and Khunjerab Pass.'
  }
];

export function DomesticToursPage() {
  const { content } = useSiteContent();
  const [selectedStyle, setSelectedStyle] = useState<'all' | 'family' | 'honeymoon' | 'adventure'>('all');
  const [inquiryTarget, setInquiryTarget] = useState('Northern Pakistan Tour');

  const domesticDestinations = content.destinations.filter((d) => d.category === 'domestic');
  const domesticPackages = content.packages.filter((p) => {
    if (p.category !== 'domestic') return false;
    if (selectedStyle === 'all') return true;
    const sub = p.subCategory.toLowerCase();
    if (selectedStyle === 'family') return sub.includes('family');
    if (selectedStyle === 'honeymoon') return sub.includes('honeymoon');
    if (selectedStyle === 'adventure') return sub.includes('adventure') || sub.includes('sightseeing');
    return true;
  });

  const handleSelectPackage = (pkg: TourPackage) => {
    setInquiryTarget(pkg.name);
    document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="Pakistan Tour Packages – Hunza, Skardu, Naran, Swat, Murree, Neelum & Fairy Meadows | MJ Travel & Tours"
        description="Explore Northern Pakistan tours to Hunza, Skardu, Naran Kaghan, Swat Kalam, Murree Galiyat, Gilgit, Neelum Valley, and Fairy Meadows with departures from Islamabad, Lahore, and Karachi."
        canonicalPath="/domestic-tours"
      />

      {/* Page Hero */}
      <section className="bg-[#0B2545] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#D4A85A]">Pakistan Tourism</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 leading-tight text-balance">
              Pakistan Tour Packages &amp; Northern Areas Guides
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              From the Karakoram peaks of Hunza, Skardu, Gilgit, and Fairy Meadows to the alpine valleys of Naran
              Kaghan, Swat Kalam, Neelum Valley, and Murree—every itinerary is tailored around your departure city,
              travel dates, and group size.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#domestic-destinations"
                className="px-5 py-3 text-sm font-semibold text-[#0B2545] bg-[#D4A85A] hover:bg-[#e0b972] rounded-lg transition-colors"
              >
                Explore Destinations
              </a>
              <a
                href="#inquiry-form"
                className="px-5 py-3 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors"
              >
                Request Pakistan Tour Quote
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <DestinationVisual
              imageUrl="/src/assets/images/dest_skardu_lake_1796317770848.jpg"
              imageAlt="Upper Kachura Lake in Skardu Northern Pakistan"
              title="Northern Pakistan"
              visualVariant="photo"
              className="aspect-[4/3] rounded-2xl border border-white/10"
              priority
            />
          </div>
        </div>
      </section>

      {/* Tour Styles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TOUR_STYLES.map((style) => (
            <div key={style.title} className="bg-white rounded-xl border border-slate-200 p-6">
              <Compass className="w-5 h-5 text-[#B68A3E] mb-3" />
              <h2 className="font-display text-xl font-semibold text-[#0B2545]">{style.title}</h2>
              <p className="text-sm text-[#172033]/75 mt-2 leading-relaxed">{style.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Destinations Grid */}
      <section id="domestic-destinations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold text-[#B68A3E]">8 Northern Destinations</p>
          <h2 className="font-display text-3xl font-semibold text-[#0B2545] mt-2">
            Hunza, Skardu, Naran Kaghan, Swat, Murree, Gilgit, Neelum Valley &amp; Fairy Meadows
          </h2>
          <p className="text-sm text-[#172033]/75 mt-2">
            Select a region to read seasonal travel notes, access routes from Islamabad, accommodation insights, FAQs,
            and sample day-by-day itineraries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domesticDestinations.map((dest) => (
            <article
              key={dest.id}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div>
                <DestinationVisual
                  imageUrl={dest.imageUrl}
                  imageAlt={dest.imageAlt}
                  title={dest.name}
                  subtitle={dest.recommendedDuration}
                  visualVariant={dest.visualVariant}
                  className="aspect-[4/3] w-full"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-[#172033]/65">
                    <Calendar className="w-3.5 h-3.5 text-[#B68A3E]" />
                    <span>{dest.recommendedDuration}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B2545] mt-2">{dest.name}</h3>
                  <p className="text-sm text-[#172033]/80 mt-2 leading-relaxed">{dest.description}</p>
                  <p className="text-xs text-[#172033]/70 mt-3 pt-3 border-t border-slate-100">
                    <strong className="text-[#0B2545]">Best Season:</strong> {dest.bestTravelSeason}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 flex items-center justify-between gap-3">
                <Link
                  to={`/domestic-tours/${dest.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#B68A3E]"
                >
                  View Itinerary &amp; Details
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#inquiry-form"
                  onClick={() => setInquiryTarget(dest.name)}
                  className="text-xs font-semibold text-[#B68A3E] hover:underline"
                >
                  Inquire
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Domestic Packages */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#B68A3E]">Domestic Packages</p>
              <h2 className="font-display text-3xl font-semibold text-[#0B2545] mt-2">
                Customizable Pakistan Tour Packages
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-[#F5F7FA] rounded-lg border border-slate-200 w-full sm:w-fit">
              {(
                [
                  { id: 'all', label: 'All Tours' },
                  { id: 'family', label: 'Family' },
                  { id: 'honeymoon', label: 'Honeymoon' },
                  { id: 'adventure', label: 'Adventure' }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedStyle(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    selectedStyle === tab.id
                      ? 'bg-white text-[#0B2545] shadow-xs'
                      : 'text-[#172033]/70 hover:text-[#0B2545]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {domesticPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} onSelectForInquiry={handleSelectPackage} />
            ))}
          </div>
        </div>
      </section>

      {/* Helpful Pakistan Planning Guides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#B68A3E]">Planning Guides &amp; Seasonal Advice</p>
            <h2 className="font-display text-2xl font-semibold text-[#0B2545] mt-1">
              Preparing for Northern Pakistan?
            </h2>
            <p className="text-sm text-[#172033]/75 mt-1.5 leading-relaxed">
              Compare seasonal road conditions across Babusar Top, Karakoram Highway, Neelum Valley, and Skardu flights
              before choosing your dates.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link
              to="/blog/best-places-to-visit-in-pakistan"
              className="px-4 py-2.5 rounded-lg border border-slate-300 text-[#0B2545] hover:bg-[#F5F7FA]"
            >
              Best Places to Visit in Pakistan
            </Link>
            <Link
              to="/blog/pakistan-northern-areas-travel-guide"
              className="px-4 py-2.5 rounded-lg border border-slate-300 text-[#0B2545] hover:bg-[#F5F7FA]"
            >
              Northern Areas Travel Guide
            </Link>
            <Link
              to="/travel-questions"
              className="px-4 py-2.5 rounded-lg bg-[#0B2545] text-white hover:bg-[#13315C]"
            >
              Pakistan Travel Q&amp;A
            </Link>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <InquiryForm
          defaultDestination={inquiryTarget}
          defaultCategory="Domestic Tours"
          sourcePage="/domestic-tours"
          heading="Plan Your Pakistan Domestic Tour"
          subheading="Tell us your preferred valley, departure city (Islamabad, Lahore, Karachi), and dates for a customized quotation."
        />
      </section>
    </>
  );
}
