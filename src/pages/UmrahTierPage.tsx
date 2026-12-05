import { ArrowLeft, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import { getPackageMedia } from '../utils/mediaLibrary.ts';

export function UmrahTierPage() {
  const { tierSlug } = useParams<{ tierSlug: string }>();
  const { content } = useSiteContent();

  const pkg = content.packages.find((p) => p.category === 'umrah' && p.slug === tierSlug);

  if (!pkg) {
    return (
      <>
        <SeoHead
          title="Umrah Package Not Found | MJ Travel & Tours"
          description="The requested Umrah package tier could not be found."
          canonicalPath={`/umrah-packages/${tierSlug || ''}`}
          robots="noindex, follow"
        />
        <section className="max-w-3xl mx-auto px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-semibold text-[#0B2545]">Umrah Package Not Found</h1>
          <Link
            to="/umrah-packages"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            All Umrah Packages
          </Link>
        </section>
      </>
    );
  }

  const pkgMedia = getPackageMedia(pkg, content.destinations);

  return (
    <>
      <SeoHead
        title={`${pkg.name} From Pakistan | MJ Travel & Tours`}
        description={`${pkg.summary} Departure support from Islamabad, Lahore, Karachi, and Peshawar with Umrah visa guidance.`}
        canonicalPath={`/umrah-packages/${pkg.slug}`}
        ogImage={pkgMedia.imageUrl || '/src/assets/images/dest_makkah_haram_1796317771593.jpg'}
      />

      <section className="bg-[#0B2545] text-white py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex flex-wrap items-center gap-2 mb-5">
              <Link to="/" className="hover:text-[#D4A85A]">
                Home
              </Link>
              <span>/</span>
              <Link to="/umrah-packages" className="hover:text-[#D4A85A]">
                Umrah Packages
              </Link>
              <span>/</span>
              <span className="text-[#D4A85A]">{pkg.name}</span>
            </nav>

            <p className="text-xs font-semibold text-[#D4A85A]">{pkg.subCategory} · Makkah &amp; Madinah</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 text-balance">{pkg.name}</h1>
            <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">{pkg.summary}</p>
          </div>
          <div className="lg:col-span-5">
            <DestinationVisual
              imageUrl={pkgMedia.imageUrl}
              imageAlt={pkgMedia.imageAlt}
              title={pkg.name}
              visualVariant={pkgMedia.visualVariant}
              className="aspect-[4/3] rounded-2xl border border-white/10"
              priority
            />
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#0B2545]">Package Framework</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F5F7FA] p-4 rounded-xl text-xs">
              <div>
                <p className="font-semibold text-[#0B2545]">Duration</p>
                <p className="text-[#172033]/80 mt-0.5">{pkg.duration}</p>
              </div>
              <div>
                <p className="font-semibold text-[#0B2545]">Departure Cities</p>
                <p className="text-[#172033]/80 mt-0.5">{pkg.departureCity}</p>
              </div>
              <div>
                <p className="font-semibold text-[#0B2545]">Hotel Category</p>
                <p className="text-[#172033]/80 mt-0.5">{pkg.hotelCategory}</p>
              </div>
              <div>
                <p className="font-semibold text-[#0B2545]">Distance from Haram</p>
                <p className="text-[#172033]/80 mt-0.5">{pkg.distanceFromHaram || 'Verified at quotation'}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="font-semibold text-[#0B2545]">Transport &amp; Visa Assistance</p>
                <p className="text-[#172033]/80 mt-0.5">
                  {pkg.transportArrangements} — {pkg.visaAssistance}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <h3 className="text-xs font-semibold text-[#0B2545] mb-2">Included Services</h3>
                <ul className="space-y-2">
                  {pkg.includedServices.map((inc, idx) => (
                    <li key={idx} className="text-xs text-[#172033]/85 flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-700 mt-0.5 shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#0B2545] mb-2">Exclusions</h3>
                <ul className="space-y-2">
                  {pkg.exclusions.map((exc, idx) => (
                    <li key={idx} className="text-xs text-[#172033]/75 flex items-start gap-2">
                      <span className="text-slate-400">–</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-xs text-[#172033]/80 space-y-2">
            <p className="font-semibold text-[#0B2545]">Helpful Umrah Guides</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/blog/umrah-preparation-guide-for-pakistani-travelers" className="underline text-[#0B2545]">
                Umrah Preparation Guide for Pakistani Travelers
              </Link>
              <Link to="/blog/umrah-packing-checklist" className="underline text-[#0B2545]">
                Umrah Packing Checklist
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <InquiryForm
            defaultDestination={pkg.name}
            defaultCategory="Umrah Packages"
            sourcePage={`/umrah-packages/${pkg.slug}`}
            compact
            heading={`Quote: ${pkg.name}`}
            subheading="Tell us your departure city, travel month, and number of pilgrims."
          />
        </div>
      </section>
    </>
  );
}
