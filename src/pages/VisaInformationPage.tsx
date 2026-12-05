import { AlertTriangle, ArrowRight, ChevronDown, ExternalLink, FileCheck2, Globe2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import { getVisaCountryMedia } from '../utils/mediaLibrary.ts';

export function VisaInformationPage() {
  const { content } = useSiteContent();
  const { visaCountries, visaFaqs } = content;

  const [selectedSlug, setSelectedSlug] = useState<string>(visaCountries[0]?.slug || 'saudi-arabia');
  const [openFaqId, setOpenFaqId] = useState<string | null>(visaFaqs[0]?.id || null);

  const activeCountry = visaCountries.find((c) => c.slug === selectedSlug) || visaCountries[0];

  return (
    <>
      <SeoHead
        title="Visa Information & Policy Guidance | MJ Travel & Tours"
        description="General country-wise visa checklists, application steps, official embassy links, and visa guidance for Saudi Arabia, UAE, Turkey, Malaysia, Thailand, Azerbaijan, and Europe."
        canonicalPath="/visa-information"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: visaFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer
            }
          }))
        }}
      />

      {/* Header */}
      <section className="bg-[#0B2545] text-white py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#D4A85A]">Visa Assistance &amp; Policy Reference</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 text-balance">
              Visa Information &amp; General Guidance
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Review country-wise document checklists, general application procedures, and direct links to official
              embassy and government immigration portals before planning your trip.
            </p>
          </div>
        </div>
      </section>

      {/* Mandatory Guidance Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-5 sm:p-6 flex items-start gap-3.5">
          <AlertTriangle className="w-5 h-5 text-amber-700 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-amber-900">Important Visa Policy Notice</p>
            <p className="text-sm text-amber-950/90 mt-1 leading-relaxed">
              Visa information is provided for general guidance and may change without notice. Final requirements and
              approval decisions are determined by the relevant embassy, consulate, or immigration authority.
            </p>
          </div>
        </div>
      </section>

      {/* Country-wise Visa Guide */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Country Selector */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-4">
              <p className="text-xs font-semibold text-[#0B2545] px-2 pb-3 border-b border-slate-100">
                Select Destination Country
              </p>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                {visaCountries.map((country) => {
                  const isActive = country.slug === activeCountry?.slug;
                  return (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => setSelectedSlug(country.slug)}
                      className={`w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isActive
                          ? 'bg-[#0B2545] text-white'
                          : 'text-[#172033] hover:bg-[#F5F7FA]'
                      }`}
                    >
                      <span>{country.country}</span>
                      <span className={`text-xs shrink-0 ${isActive ? 'text-[#D4A85A]' : 'text-slate-400'}`}>
                        {country.lastVerifiedDate}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Country Details */}
          <div className="lg:col-span-8">
            {activeCountry && (() => {
              const countryMedia = getVisaCountryMedia(activeCountry.slug, activeCountry.country);
              return (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <DestinationVisual
                  imageUrl={countryMedia.imageUrl}
                  imageAlt={countryMedia.imageAlt}
                  title={activeCountry.country}
                  subtitle={activeCountry.estimatedProcessingTime}
                  visualVariant={countryMedia.visualVariant}
                  className="aspect-[16/7] w-full"
                />
                <div className="p-5 sm:p-8 space-y-7">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
                  <div>
                    <p className="text-xs font-semibold text-[#B68A3E]">
                      Last Verified: <span className="tabular-nums">{activeCountry.lastVerifiedDate}</span>
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545] mt-1">
                      {activeCountry.country}
                    </h2>
                  </div>

                  <a
                    href={activeCountry.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B2545] bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 rounded-lg transition-colors w-full sm:w-auto sm:shrink-0 text-center"
                  >
                    <Globe2 className="w-4 h-4 text-[#B68A3E] shrink-0" />
                    <span>{activeCountry.officialPortalLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>

                {/* Visa Types */}
                <div>
                  <h3 className="text-sm font-semibold text-[#0B2545]">Common Visa Categories</h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {activeCountry.visaTypes.map((type, idx) => (
                      <li key={idx} className="text-sm text-[#172033]/85 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4A85A] shrink-0" />
                        <span>{type}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Document Checklist & Process */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="bg-[#F5F7FA] rounded-xl p-5 border border-slate-200/70">
                    <h3 className="text-sm font-semibold text-[#0B2545] flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4 text-[#B68A3E]" />
                      General Document Checklist
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {activeCountry.documentChecklist.map((doc, idx) => (
                        <li key={idx} className="text-xs text-[#172033]/85 leading-relaxed flex items-start gap-2">
                          <span className="text-[#B68A3E] font-semibold">•</span>
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#F5F7FA] rounded-xl p-5 border border-slate-200/70">
                    <h3 className="text-sm font-semibold text-[#0B2545]">General Application Steps</h3>
                    <ol className="mt-3 space-y-2.5">
                      {activeCountry.applicationProcess.map((step, idx) => (
                        <li key={idx} className="text-xs text-[#172033]/85 leading-relaxed flex items-start gap-2.5">
                          <span className="text-xs font-semibold text-[#0B2545] tabular-nums shrink-0">
                            {idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Timelines & Fees */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                  <div>
                    <p className="text-xs font-semibold text-[#0B2545]">Estimated Processing Time</p>
                    <p className="text-xs text-[#172033]/80 mt-1 leading-relaxed">
                      {activeCountry.estimatedProcessingTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#0B2545]">Visa Fee Guidance</p>
                    <p className="text-xs text-[#172033]/80 mt-1 leading-relaxed">{activeCountry.visaFeeNote}</p>
                  </div>
                </div>

                {activeCountry.notes && (
                  <p className="text-xs text-[#172033]/75 bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 leading-relaxed">
                    <strong>Note:</strong> {activeCountry.notes}
                  </p>
                )}

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={`/visa-information/${activeCountry.urlSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2545] hover:text-[#B68A3E]"
                  >
                    Open Dedicated {activeCountry.country} Visa Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/blog/visa-application-guides-pakistan"
                    className="text-xs font-semibold text-[#B68A3E] hover:underline"
                  >
                    Read General Visa Document Preparation Guide
                  </Link>
                </div>
                </div>
              </div>
              );
            })()}

            {/* Crawlable Index of All Country Visa Pages */}
            <div className="mt-6 bg-white rounded-2xl border border-slate-200 p-5">
              <p className="text-xs font-semibold text-[#0B2545] mb-3">Individual Country Visa Pages</p>
              <div className="flex flex-wrap gap-3 text-xs">
                {visaCountries.map((country) => (
                  <Link
                    key={country.id}
                    to={`/visa-information/${country.urlSlug}`}
                    className="underline text-[#0B2545] hover:text-[#B68A3E]"
                  >
                    {country.country} Visa Guide
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visa FAQs */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#0B2545] mb-6">Frequently Asked Questions</h2>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
            {visaFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#0B2545]">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#172033]/80 leading-relaxed">{faq.answer}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visa Inquiry Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <InquiryForm
          defaultDestination={activeCountry?.country || ''}
          defaultCategory="Visa Assistance"
          sourcePage="/visa-information"
          heading="Request Visa Document Guidance"
          subheading="Tell us your nationality, destination country, and intended travel month."
        />
      </section>
    </>
  );
}
