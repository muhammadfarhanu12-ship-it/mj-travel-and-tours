import { Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import type { InquiryCategory } from '../types/travel.ts';
import { trackEvent } from '../utils/analytics.ts';

const ALLOWED_CATS: ReadonlySet<string> = new Set([
  'Domestic Tours',
  'Umrah Packages',
  'International Tours',
  'Visa Assistance',
  'General Inquiry'
]);

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const { content, config, buildWhatsAppUrl, buildPhoneHref } = useSiteContent();

  const paramDest = searchParams.get('destination') || '';
  const paramCatRaw = searchParams.get('category') || 'Domestic Tours';
  const defaultCategory: InquiryCategory = ALLOWED_CATS.has(paramCatRaw)
    ? (paramCatRaw as InquiryCategory)
    : 'Domestic Tours';

  const whatsappUrl = buildWhatsAppUrl('Hello MJ Travel & Tours, I would like to inquire about planning a trip.');
  const phoneHref = buildPhoneHref();

  return (
    <>
      <SeoHead
        title="Contact & Booking Inquiry | MJ Travel & Tours"
        description="Contact MJ Travel & Tours to request quotes for Pakistan domestic tours, Umrah packages, international holidays, and visa assistance."
        canonicalPath="/contact"
      />

      <section className="bg-[#0B2545] text-white py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#D4A85A]">Travel Inquiry Desk</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 text-balance">
            Plan Your Journey With Our Team
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Submit your trip requirements below for domestic Pakistan tours, Umrah travel coordination, international
            holidays, or visa document guidance.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0B2545]">Agency Contact Details</h2>
              <p className="text-sm text-[#172033]/75 leading-relaxed">
                Every inquiry submitted through this form is recorded with a unique reference ID so our travel team can
                respond with accurate availability and live pricing.
              </p>

              <div className="space-y-4 pt-2 border-t border-slate-100 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B68A3E] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#0B2545]">Email Desk</p>
                    {config.contactEmail ? (
                      <a href={`mailto:${config.contactEmail}`} className="text-[#172033] hover:underline">
                        {config.contactEmail}
                      </a>
                    ) : (
                      <p className="text-xs text-[#172033]/70">
                        Use the inquiry form on this page. (Agency email forwarding can be configured via SMTP
                        variables in <code>.env</code> or Site Settings.)
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-[#B68A3E] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#0B2545]">WhatsApp Support</p>
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('whatsapp_click', '/contact', 'contact_page_whatsapp')}
                        className="text-sm font-semibold text-emerald-700 hover:underline"
                      >
                        Chat on WhatsApp
                      </a>
                    ) : (
                      <p className="text-xs text-[#172033]/70">
                        Include your WhatsApp number in the form and our team will reach out once configured.
                      </p>
                    )}
                  </div>
                </div>

                {phoneHref && config.contactPhone && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#B68A3E] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-[#0B2545]">Phone Desk</p>
                      <a
                        href={phoneHref}
                        onClick={() => trackEvent('phone_click', '/contact', 'contact_page_phone')}
                        className="text-sm font-semibold text-[#0B2545] hover:underline tabular-nums"
                      >
                        {config.contactPhone}
                      </a>
                    </div>
                  </div>
                )}

                {config.officeAddress && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#B68A3E] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-[#0B2545]">Office Location</p>
                      <p className="text-xs text-[#172033]/80">{config.officeAddress}</p>
                    </div>
                  </div>
                )}

                {config.businessHours && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#B68A3E] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-[#0B2545]">Business Hours</p>
                      <p className="text-xs text-[#172033]/80">{config.businessHours}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-[#172033]/75">
                <p className="font-semibold text-[#0B2545]">Pakistan Departure Coverage</p>
                <p className="leading-relaxed">
                  Serving travelers across {content.companyInfo.serviceCitiesPakistan.join(', ')}.
                </p>
                <p>
                  <Link to="/booking-and-cancellation-policy" className="underline text-[#0B2545] hover:text-[#B68A3E]">
                    Read Booking &amp; Cancellation Policy
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm
              defaultDestination={paramDest}
              defaultCategory={defaultCategory}
              sourcePage="/contact"
              heading="Send a Travel or Visa Inquiry"
              subheading="All fields marked with * are required so we can reply accurately."
            />
          </div>
        </div>
      </section>
    </>
  );
}
