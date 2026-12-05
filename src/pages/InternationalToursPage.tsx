import { ArrowRight, Calendar } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { PackageCard } from '../components/PackageCard.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import type { TourPackage } from '../types/travel.ts';

export function InternationalToursPage() {
  const { content } = useSiteContent();
  const [selectedSlug, setSelectedSlug] = useState<string>('all');
  const [inquiryTarget, setInquiryTarget] = useState('International Holiday Package');

  const internationalDestinations = content.destinations.filter((d) => d.category === 'international');
  const internationalPackages = content.packages.filter((p) => {
    if (p.category !== 'international') return false;
    if (selectedSlug === 'all') return true;
    return p.destinationSlug === selectedSlug;
  });

  const handleSelectPackage = (pkg: TourPackage) => {
    setInquiryTarget(pkg.name);
    document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="International Tour Packages From Pakistan – Dubai, Turkey, Malaysia & More | MJ Travel & Tours"
        description="Explore curated international holiday packages from Pakistan for Dubai, Turkey, Malaysia, Thailand, Azerbaijan, Saudi Arabia, Maldives, and Europe with visa guidance."
        canonicalPath="/international-tours"
      />

      {/* Hero */}
      <section className="bg-[#0B2545] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#D4A85A]">Global Holidays</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 leading-tight text-balance">
              International Tours &amp; Curated Holidays
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              Discover city breaks, cultural circuits, and island retreats across the Middle East, Caucasus, Southeast
              Asia, and Europe—coordinated around your departure city, flight preferences, and visa timeline.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#intl-destinations"
                className="px-5 py-3 text-sm font-semibold text-[#0B2545] bg-[#D4A85A] hover:bg-[#e0b972] rounded-lg transition-colors"
              >
                Browse Countries
              </a>
              <a
                href="#inquiry-form"
                className="px-5 py-3 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors"
              >
                Plan International Trip
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <DestinationVisual
              imageUrl="/src/assets/images/dest_istanbul_bosphorus_1796317773354.jpg"
              imageAlt="Istanbul Bosphorus and Ottoman domes at sunset"
              title="International Holidays"
              visualVariant="photo"
              className="aspect-[4/3] rounded-2xl border border-white/10"
              priority
            />
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section id="intl-destinations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#B68A3E]">Destinations</p>
          <h2 className="font-display text-3xl font-semibold text-[#0B2545] mt-2">
            Explore International Destinations
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {internationalDestinations.map((dest) => (
            <article
              key={dest.id}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div>
                <DestinationVisual
                  imageUrl={dest.imageUrl}
                  imageAlt={dest.imageAlt}
                  title={dest.name}
                  subtitle={dest.country}
                  visualVariant={dest.visualVariant}
                  className="aspect-[4/3] w-full"
                />
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-xs text-[#172033]/65">
                    <Calendar className="w-3.5 h-3.5 text-[#B68A3E]" />
                    <span>{dest.recommendedDuration}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0B2545] mt-1.5">{dest.name}</h3>
                  <p className="text-xs text-[#172033]/75 mt-2 line-clamp-3 leading-relaxed">{dest.description}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                <Link
                  to={`/international-tours/${dest.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2545] hover:text-[#B68A3E]"
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="#inquiry-form"
                  onClick={() => setInquiryTarget(dest.name)}
                  className="text-xs font-semibold text-[#B68A3E] hover:underline"
                >
                  Quote
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* International Packages */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#B68A3E]">Holiday Packages</p>
              <h2 className="font-display text-3xl font-semibold text-[#0B2545] mt-2">
                International Package Frameworks
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-[#F5F7FA] rounded-lg border border-slate-200 w-full lg:w-fit">
              <button
                type="button"
                onClick={() => setSelectedSlug('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  selectedSlug === 'all' ? 'bg-white text-[#0B2545] shadow-xs' : 'text-[#172033]/70'
                }`}
              >
                All Countries
              </button>
              {internationalDestinations
                .filter((d) => content.packages.some((p) => p.destinationSlug === d.slug))
                .map((dest) => (
                  <button
                    key={dest.slug}
                    type="button"
                    onClick={() => setSelectedSlug(dest.slug)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      selectedSlug === dest.slug ? 'bg-white text-[#0B2545] shadow-xs' : 'text-[#172033]/70'
                    }`}
                  >
                    {dest.name}
                  </button>
                ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internationalPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} onSelectForInquiry={handleSelectPackage} />
            ))}
          </div>
        </div>
      </section>

      {/* International Guides & Visa Cross-Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#B68A3E]">Pre-Departure Planning</p>
            <h2 className="font-display text-2xl font-semibold text-[#0B2545] mt-1">
              International Country Guides &amp; Visa Readiness
            </h2>
            <p className="text-sm text-[#172033]/75 mt-1.5 leading-relaxed">
              Review seasonal travel guides and embassy visa checklists before booking international flights from
              Pakistan.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link
              to="/blog/dubai-travel-guide-for-pakistani-families"
              className="px-3.5 py-2 rounded-lg border border-slate-300 text-[#0B2545] hover:bg-[#F5F7FA]"
            >
              Dubai Family Guide
            </Link>
            <Link
              to="/blog/turkey-travel-guide-for-pakistani-travelers"
              className="px-3.5 py-2 rounded-lg border border-slate-300 text-[#0B2545] hover:bg-[#F5F7FA]"
            >
              Turkey Travel Guide
            </Link>
            <Link
              to="/visa-information"
              className="px-3.5 py-2 rounded-lg bg-[#0B2545] text-white hover:bg-[#13315C]"
            >
              Country Visa Guides
            </Link>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <InquiryForm
          defaultDestination={inquiryTarget}
          defaultCategory="International Tours"
          sourcePage="/international-tours"
          heading="Request an International Holiday Quote"
          subheading="Let us know your preferred country, departure city, and travel dates."
        />
      </section>
    </>
  );
}
