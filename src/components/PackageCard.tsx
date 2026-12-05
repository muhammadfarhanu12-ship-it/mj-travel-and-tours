import { ArrowRight, Check, MessageSquare, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import type { TourPackage } from '../types/travel.ts';
import { trackEvent } from '../utils/analytics.ts';
import { getPackageMedia } from '../utils/mediaLibrary.ts';
import { DestinationVisual } from './DestinationVisual.tsx';

interface PackageCardProps {
  pkg: TourPackage;
  onSelectForInquiry?: (pkg: TourPackage) => void;
}

export function PackageCard({ pkg, onSelectForInquiry }: PackageCardProps) {
  const { content, buildWhatsAppUrl } = useSiteContent();
  const [detailsOpen, setDetailsOpen] = useState(false);

  const categoryLabel =
    pkg.category === 'domestic' ? 'Domestic Tours' : pkg.category === 'umrah' ? 'Umrah Packages' : 'International Tours';

  const whatsappUrl = buildWhatsAppUrl(
    `Hello MJ Travel & Tours, I would like a quote for the "${pkg.name}" (${pkg.duration}).`
  );

  const detailRoute =
    pkg.category === 'domestic'
      ? `/domestic-tours/${pkg.destinationSlug}`
      : pkg.category === 'international'
        ? `/international-tours/${pkg.destinationSlug}`
        : `/umrah-packages/${pkg.slug}`;

  const pkgMedia = getPackageMedia(pkg, content.destinations);

  return (
    <>
      <article className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md">
        <div>
          <DestinationVisual
            imageUrl={pkgMedia.imageUrl}
            imageAlt={pkgMedia.imageAlt}
            title={pkg.destinationName}
            subtitle={pkg.duration}
            visualVariant={pkgMedia.visualVariant}
            className="aspect-[16/9] w-full"
          />

          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#172033]/65">
              <span className="text-[#B68A3E] font-semibold">{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{pkg.subCategory}</span>
              <span aria-hidden="true">·</span>
              <span>{pkg.availabilityStatus}</span>
            </div>

            <h3 className="font-display text-xl font-semibold text-[#0B2545] mt-2.5 leading-snug">{pkg.name}</h3>
            <p className="text-xs text-[#172033]/70 mt-1">
              {pkg.destinationName} · {pkg.duration}
            </p>

            <p className="text-sm text-[#172033]/80 mt-3 leading-relaxed">{pkg.summary}</p>

            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="text-xs font-semibold text-[#0B2545] mb-2">Included Services</p>
              <ul className="space-y-1.5">
                {pkg.includedServices.slice(0, 3).map((item, idx) => (
                  <li key={idx} className="text-xs text-[#172033]/80 flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#B68A3E] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-4 border-t border-slate-100">
          <div className="flex items-baseline justify-between mb-4">
            <span className="text-xs text-[#172033]/65">Pricing</span>
            <span className="text-sm font-semibold text-[#0B2545]">{pkg.priceText || 'Request a Quote'}</span>
          </div>

          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setDetailsOpen(true);
                trackEvent('package_view', detailRoute, pkg.name);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              View Details
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', detailRoute, pkg.name)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#0B2545] bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#B68A3E]" />
                WhatsApp
              </a>
            ) : onSelectForInquiry ? (
              <button
                type="button"
                onClick={() => onSelectForInquiry(pkg)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#0B2545] bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#B68A3E]" />
                Inquire
              </button>
            ) : (
              <Link
                to={`/contact?destination=${encodeURIComponent(pkg.name)}&category=${encodeURIComponent(categoryLabel)}#inquiry-form`}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#0B2545] bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#B68A3E]" />
                Inquire
              </Link>
            )}
          </div>
        </div>
      </article>

      {detailsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`pkg-modal-title-${pkg.id}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0B2545]/60 backdrop-blur-xs"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90dvh] overflow-y-auto border border-slate-200 shadow-xl p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-[#B68A3E]">
                  {categoryLabel} · {pkg.subCategory}
                </p>
                <h4 id={`pkg-modal-title-${pkg.id}`} className="font-display text-2xl font-semibold text-[#0B2545] mt-1">
                  {pkg.name}
                </h4>
                <p className="text-sm text-[#172033]/75 mt-1">
                  {pkg.destinationName} · {pkg.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                aria-label="Close package details"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-5 text-sm text-[#172033]">
              <p className="leading-relaxed text-[#172033]/85">{pkg.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F5F7FA] p-4 rounded-xl border border-slate-200/70">
                <div>
                  <p className="text-xs font-semibold text-[#0B2545]">Departure City</p>
                  <p className="text-xs text-[#172033]/80 mt-0.5">{pkg.departureCity}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0B2545]">Hotel Category</p>
                  <p className="text-xs text-[#172033]/80 mt-0.5">{pkg.hotelCategory}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0B2545]">Flight Details</p>
                  <p className="text-xs text-[#172033]/80 mt-0.5">{pkg.flightDetails}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0B2545]">Travel Dates</p>
                  <p className="text-xs text-[#172033]/80 mt-0.5">{pkg.travelDates}</p>
                </div>
                {pkg.distanceFromHaram && (
                  <div className="sm:col-span-2">
                    <p className="text-xs font-semibold text-[#0B2545]">Distance from Haram</p>
                    <p className="text-xs text-[#172033]/80 mt-0.5">{pkg.distanceFromHaram}</p>
                  </div>
                )}
                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold text-[#0B2545]">Transport &amp; Visa Assistance</p>
                  <p className="text-xs text-[#172033]/80 mt-0.5">
                    {pkg.transportArrangements} — {pkg.visaAssistance}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h5 className="text-xs font-semibold text-[#0B2545] mb-2">Included Services</h5>
                  <ul className="space-y-1.5">
                    {pkg.includedServices.map((inc, i) => (
                      <li key={i} className="text-xs text-[#172033]/80 flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-700 mt-0.5 shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="text-xs font-semibold text-[#0B2545] mb-2">Exclusions</h5>
                  <ul className="space-y-1.5">
                    {pkg.exclusions.map((exc, i) => (
                      <li key={i} className="text-xs text-[#172033]/75 flex items-start gap-2">
                        <span className="text-slate-400 mt-0.5">–</span>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-xs text-[#172033]/70">
                Quotes are verified against current supplier inventory. Review our{' '}
                <Link
                  to="/booking-and-cancellation-policy"
                  onClick={() => setDetailsOpen(false)}
                  className="text-[#0B2545] font-semibold underline"
                >
                  Booking &amp; Cancellation Policy
                </Link>
                .
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#172033]/65">Quotation Status</p>
                <p className="text-base font-semibold text-[#0B2545]">{pkg.priceText || 'Request a Quote'}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to={detailRoute}
                  onClick={() => setDetailsOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-[#0B2545] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  {pkg.category === 'umrah' ? 'Full Tier Page' : 'Destination Guide'}
                </Link>
                <Link
                  to={`/contact?destination=${encodeURIComponent(pkg.name)}&category=${encodeURIComponent(categoryLabel)}#inquiry-form`}
                  onClick={() => setDetailsOpen(false)}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded-lg transition-colors"
                >
                  Request Custom Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
