import { AlertTriangle, ArrowLeft, ExternalLink, FileCheck2, Globe2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import { getVisaCountryMedia } from '../utils/mediaLibrary.ts';

export function VisaCountryPage() {
  const { urlSlug } = useParams<{ urlSlug: string }>();
  const { content } = useSiteContent();

  const country = content.visaCountries.find((v) => v.urlSlug === urlSlug || v.slug === urlSlug);

  if (!country) {
    return (
      <>
        <SeoHead
          title="Visa Guide Not Found | MJ Travel & Tours"
          description="The requested country visa guide could not be found."
          canonicalPath={`/visa-information/${urlSlug || ''}`}
          robots="noindex, follow"
        />
        <section className="max-w-3xl mx-auto px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-semibold text-[#0B2545]">Visa Guide Not Found</h1>
          <Link
            to="/visa-information"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            All Visa Guides
          </Link>
        </section>
      </>
    );
  }

  const countryMedia = getVisaCountryMedia(country.slug, country.country);

  return (
    <>
      <SeoHead
        title={country.seoTitle}
        description={country.seoDescription}
        canonicalPath={`/visa-information/${country.urlSlug}`}
        ogImage={countryMedia.imageUrl}
      />

      <section className="bg-[#0B2545] text-white py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex flex-wrap items-center gap-2 mb-5">
              <Link to="/" className="hover:text-[#D4A85A]">
                Home
              </Link>
              <span>/</span>
              <Link to="/visa-information" className="hover:text-[#D4A85A]">
                Visa Information
              </Link>
              <span>/</span>
              <span className="text-[#D4A85A]">{country.country}</span>
            </nav>

            <p className="text-xs font-semibold text-[#D4A85A] tabular-nums">
              Last Verified: {country.lastVerifiedDate}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 text-balance">
              {country.country} Visa Information for Pakistani Citizens
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              General visa categories, document checklist, application steps, and official government portal reference.
            </p>
          </div>
          <div className="lg:col-span-5">
            <DestinationVisual
              imageUrl={countryMedia.imageUrl}
              imageAlt={countryMedia.imageAlt}
              title={country.country}
              visualVariant={countryMedia.visualVariant}
              className="aspect-[4/3] rounded-2xl border border-white/10"
              priority
            />
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-5 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 mt-0.5 shrink-0" />
          <p className="text-sm text-amber-950/90 leading-relaxed">
            Visa information is provided for general guidance and may change without notice. Final requirements and
            approval decisions are determined by the relevant embassy, consulate, or immigration authority.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#0B2545]">Visa Overview &amp; Official Portal</h2>
              <p className="text-xs text-[#172033]/70 mt-1">{country.estimatedProcessingTime}</p>
            </div>
            <a
              href={country.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B2545] bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 rounded-lg w-full sm:w-auto text-center"
            >
              <Globe2 className="w-4 h-4 text-[#B68A3E] shrink-0" />
              <span>{country.officialPortalLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#0B2545]">Common Visa Types</h3>
            <ul className="mt-2.5 space-y-1.5">
              {country.visaTypes.map((type, idx) => (
                <li key={idx} className="text-sm text-[#172033]/85 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A85A] shrink-0" />
                  <span>{type}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#F5F7FA] rounded-xl p-5 border border-slate-200/70">
              <h3 className="text-sm font-semibold text-[#0B2545] flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#B68A3E]" />
                Document Checklist
              </h3>
              <ul className="mt-3 space-y-2.5">
                {country.documentChecklist.map((doc, idx) => (
                  <li key={idx} className="text-xs text-[#172033]/85 flex items-start gap-2 leading-relaxed">
                    <span className="text-[#B68A3E] font-semibold">•</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F5F7FA] rounded-xl p-5 border border-slate-200/70">
              <h3 className="text-sm font-semibold text-[#0B2545]">Application Process</h3>
              <ol className="mt-3 space-y-2.5">
                {country.applicationProcess.map((step, idx) => (
                  <li key={idx} className="text-xs text-[#172033]/85 flex items-start gap-2.5 leading-relaxed">
                    <span className="font-semibold text-[#0B2545] tabular-nums">{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 text-xs text-[#172033]/80 space-y-1.5">
            <p>
              <strong className="text-[#0B2545]">Fee Guidance:</strong> {country.visaFeeNote}
            </p>
            {country.notes && (
              <p>
                <strong className="text-[#0B2545]">Important Note:</strong> {country.notes}
              </p>
            )}
          </div>
        </div>

        <InquiryForm
          defaultDestination={country.country}
          defaultCategory="Visa Assistance"
          sourcePage={`/visa-information/${country.urlSlug}`}
          heading={`Ask About ${country.country} Visa Guidance`}
          subheading="Share your passport type and intended travel month."
        />
      </section>
    </>
  );
}
