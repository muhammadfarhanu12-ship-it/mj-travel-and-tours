import { ArrowRight, Check, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { PackageCard } from '../components/PackageCard.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import type { TourPackage } from '../types/travel.ts';

const UMRAH_TIERS = ['All', 'Economy Umrah', 'Standard Umrah', 'Premium Umrah', 'Family Umrah', 'Customized Umrah'];

const UMRAH_FAQS = [
  {
    question: 'What is typically included in an Umrah package from Pakistan?',
    answer:
      'An Umrah package usually includes Umrah visa processing coordination, Makkah and Madinah hotel stays, return airfare from major Pakistani airports when requested, and ground transfers between Jeddah or Madinah airports and hotels. Exact inclusions are listed transparently on each quotation.'
  },
  {
    question: 'Which departure cities in Pakistan are supported for Umrah packages?',
    answer:
      'MJ Travel & Tours coordinates Umrah departures from Islamabad, Lahore, Karachi, Peshawar, Sialkot, Multan, and Faisalabad based on airline availability and pilgrim travel dates.'
  },
  {
    question: 'Can families request private rooms and wheelchair-friendly hotel access?',
    answer:
      'Yes. Families traveling with elderly parents or children can request private double, triple, or quad rooms, Haram-adjacent or shuttle-supported hotels, and private GMC or coach airport transfers.'
  }
];

export function UmrahPackagesPage() {
  const { content } = useSiteContent();
  const [selectedTier, setSelectedTier] = useState('All');
  const [inquiryTarget, setInquiryTarget] = useState('Umrah Package Inquiry');

  const makkah = content.destinations.find((d) => d.slug === 'makkah');
  const madinah = content.destinations.find((d) => d.slug === 'madinah');
  const umrahPackages = content.packages.filter((p) => {
    if (p.category !== 'umrah') return false;
    if (selectedTier === 'All') return true;
    return p.subCategory.toLowerCase() === selectedTier.toLowerCase();
  });

  const handleSelectPackage = (pkg: TourPackage) => {
    setInquiryTarget(pkg.name);
    document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="Umrah Packages From Pakistan – Economy, Standard, Premium & Family | MJ Travel & Tours"
        description="Transparent Umrah travel planning from Islamabad, Lahore, Karachi, and Peshawar for Makkah and Madinah across Economy, Standard, Premium, Family, and Customized options."
        canonicalPath="/umrah-packages"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: UMRAH_FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer }
          }))
        }}
      />

      {/* Respectful Umrah Hero */}
      <section className="bg-[#0B2545] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#D4A85A]">Spiritual Journey Assistance</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 leading-tight text-balance">
              Thoughtful Umrah Travel Planning
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              We assist pilgrims and families with transparent Umrah coordination across Economy, Standard, Premium, and
              Family options. Hotel categories, Haram proximity, flight itineraries, and transfer arrangements are
              verified and quoted directly for your travel dates.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#umrah-packages"
                className="px-5 py-3 text-sm font-semibold text-[#0B2545] bg-[#D4A85A] hover:bg-[#e0b972] rounded-lg transition-colors"
              >
                Explore Umrah Options
              </a>
              <a
                href="#inquiry-form"
                className="px-5 py-3 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors"
              >
                Request Umrah Quote
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <DestinationVisual
              imageUrl="/src/assets/images/dest_makkah_haram_1796317771593.jpg"
              imageAlt="Masjid al-Haram in Makkah illuminated at dusk"
              title="Makkah al-Mukarramah"
              visualVariant="photo"
              className="aspect-[4/3] rounded-2xl border border-white/10"
              priority
            />
          </div>
        </div>
      </section>

      {/* Separate Sections for Makkah & Madinah */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {makkah && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5">
              <DestinationVisual
                imageUrl={makkah.imageUrl}
                imageAlt={makkah.imageAlt}
                title={makkah.name}
                visualVariant={makkah.visualVariant}
                className="aspect-[4/3] lg:aspect-auto lg:h-full w-full"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#B68A3E]">The Sacred Sanctuary</p>
              <h2 className="font-display text-3xl font-semibold text-[#0B2545] mt-1">Makkah al-Mukarramah</h2>
              <p className="text-sm text-[#172033]/80 mt-3 leading-relaxed">{makkah.description}</p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {makkah.highlights.map((h, i) => (
                  <li key={i} className="text-xs text-[#172033]/80 flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#B68A3E] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {madinah && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center order-2 lg:order-1">
              <p className="text-xs font-semibold text-[#B68A3E]">The Radiant City</p>
              <h2 className="font-display text-3xl font-semibold text-[#0B2545] mt-1">Madinah al-Munawwarah</h2>
              <p className="text-sm text-[#172033]/80 mt-3 leading-relaxed">{madinah.description}</p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {madinah.highlights.map((h, i) => (
                  <li key={i} className="text-xs text-[#172033]/80 flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#B68A3E] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2">
              <DestinationVisual
                imageUrl={madinah.imageUrl}
                imageAlt={madinah.imageAlt}
                title={madinah.name}
                visualVariant={madinah.visualVariant}
                className="aspect-[4/3] lg:aspect-auto lg:h-full w-full"
              />
            </div>
          </div>
        )}
      </section>

      {/* Umrah Packages Tiers */}
      <section id="umrah-packages" className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#B68A3E]">Package Categories</p>
              <h2 className="font-display text-3xl font-semibold text-[#0B2545] mt-2">
                Economy, Standard, Premium, Family &amp; Customized Umrah
              </h2>
              <p className="text-sm text-[#172033]/75 mt-2 max-w-2xl">
                Pricing and exact hotel proximity are quoted live according to your departure city, Saudi seasonal
                dates, and room sharing preference.
              </p>
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-[#F5F7FA] rounded-lg border border-slate-200 w-full lg:w-fit">
              {UMRAH_TIERS.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setSelectedTier(tier)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    selectedTier === tier
                      ? 'bg-white text-[#0B2545] shadow-xs'
                      : 'text-[#172033]/70 hover:text-[#0B2545]'
                  }`}
                >
                  {tier.replace(' Umrah', '')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {umrahPackages.map((pkg) => (
              <div key={pkg.id} className="flex flex-col gap-2">
                <PackageCard pkg={pkg} onSelectForInquiry={handleSelectPackage} />
                <Link
                  to={`/umrah-packages/${pkg.slug}`}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0B2545] hover:text-[#B68A3E] py-1"
                >
                  Open {pkg.subCategory} Dedicated Page
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departure City Coverage & Guides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#B68A3E]">Pakistan Departures &amp; Helpful Guides</p>
          <h2 className="font-display text-2xl font-semibold text-[#0B2545] mt-1">
            Coordinated Departures Across Pakistan
          </h2>
          <p className="text-sm text-[#172033]/80 mt-2 leading-relaxed">
            We arrange flights, visas, and ground transfers for pilgrims departing from Islamabad, Lahore, Karachi,
            Peshawar, Multan, Sialkot, and Faisalabad.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
            <Link
              to="/blog/umrah-preparation-guide-for-pakistani-travelers"
              className="px-3.5 py-2 rounded-lg border border-slate-300 text-[#0B2545] hover:bg-[#F5F7FA]"
            >
              Umrah Preparation Guide
            </Link>
            <Link
              to="/blog/umrah-packing-checklist"
              className="px-3.5 py-2 rounded-lg border border-slate-300 text-[#0B2545] hover:bg-[#F5F7FA]"
            >
              Umrah Packing Checklist
            </Link>
            <Link
              to="/visa-information/saudi-arabia-visa-for-pakistani-citizens"
              className="px-3.5 py-2 rounded-lg border border-slate-300 text-[#0B2545] hover:bg-[#F5F7FA]"
            >
              Saudi Visa Guidance
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-[#0B2545] flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#B68A3E]" />
            Umrah Questions &amp; Answers
          </h2>
          <div className="mt-4 space-y-4">
            {UMRAH_FAQS.map((item) => (
              <div key={item.question} className="pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                <h3 className="text-sm font-semibold text-[#0B2545]">{item.question}</h3>
                <p className="text-xs text-[#172033]/80 mt-1 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Umrah Inquiry Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <InquiryForm
          defaultDestination={inquiryTarget}
          defaultCategory="Umrah Packages"
          sourcePage="/umrah-packages"
          heading="Request an Umrah Package Quote"
          subheading="Please share your departure city, preferred travel month, number of pilgrims, and desired hotel tier."
        />
      </section>
    </>
  );
}
