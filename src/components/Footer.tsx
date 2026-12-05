import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import { trackEvent } from '../utils/analytics.ts';
import { BrandLogo } from './BrandLogo.tsx';

export function Footer() {
  const { content, config, buildWhatsAppUrl, buildPhoneHref } = useSiteContent();
  const { companyInfo } = content;
  const whatsappUrl = buildWhatsAppUrl('Hello MJ Travel & Tours, I would like to inquire about a travel package.');
  const phoneHref = buildPhoneHref();

  const activeSocials = [
    { label: 'Facebook', url: config.socialLinks.facebook, Icon: Facebook },
    { label: 'Instagram', url: config.socialLinks.instagram, Icon: Instagram },
    { label: 'LinkedIn', url: config.socialLinks.linkedin, Icon: Linkedin }
  ].filter((item) => Boolean(item.url && item.url.trim().startsWith('https://')));

  return (
    <footer className="w-full bg-[#0B2545] text-slate-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          <div className="space-y-3 min-w-0">
            <Link to="/" className="block w-fit">
              <BrandLogo variant="light" size="lg" />
            </Link>
            <p className="text-[15px] sm:text-sm text-slate-300 leading-relaxed max-w-xs">
              Your trusted travel partner for domestic tours, international holidays, Umrah packages, and visa guidance.
            </p>
            {activeSocials.length > 0 && (
              <div className="pt-1 flex items-center gap-2.5">
                {activeSocials.map(({ label, url, Icon }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex items-center justify-center w-9 h-9 sm:w-8 sm:h-8 rounded-lg border border-white/15 text-slate-300 hover:text-[#D4A85A] hover:border-[#D4A85A]/50 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-[18px] lg:text-base font-semibold text-white mb-2.5 sm:mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-[15px] sm:text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                  Travel Guides
                </Link>
              </li>
              <li>
                <Link to="/travel-questions" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                  Travel Answers &amp; FAQs
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                  Contact &amp; Inquiry
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                  Agency Portal
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-[18px] lg:text-base font-semibold text-white mb-2.5 sm:mb-3">
              Travel Categories
            </h3>
            <ul className="space-y-2 text-[15px] sm:text-sm">
              <li>
                <Link to="/domestic-tours" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                  Domestic Tours (Pakistan)
                </Link>
              </li>
              <li>
                <Link to="/umrah-packages" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                  Umrah Packages
                </Link>
              </li>
              <li>
                <Link to="/international-tours" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                  International Tours
                </Link>
              </li>
              <li>
                <Link to="/visa-information" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                  Visa Policy Guidance
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-[18px] lg:text-base font-semibold text-white mb-2.5 sm:mb-3">
              Contact Information
            </h3>
            <ul className="space-y-2.5 text-[15px] sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-[#D4A85A] mt-0.5 shrink-0" />
                {config.contactEmail ? (
                  <a
                    href={`mailto:${config.contactEmail}`}
                    className="min-w-0 text-slate-300 hover:text-[#D4A85A] transition-colors break-all"
                  >
                    {config.contactEmail}
                  </a>
                ) : (
                  <span className="min-w-0">
                    <Link to="/contact" className="text-slate-300 hover:text-[#D4A85A] transition-colors">
                      Travel Inquiry Desk
                    </Link>
                  </span>
                )}
              </li>

              {phoneHref && (
                <li className="flex items-center gap-2.5 min-w-0">
                  <Phone className="w-4 h-4 text-[#D4A85A] shrink-0" />
                  <a
                    href={phoneHref}
                    onClick={() => trackEvent('phone_click', '/footer')}
                    className="min-w-0 text-slate-300 hover:text-[#D4A85A] transition-colors tabular-nums break-words"
                  >
                    {config.contactPhone}
                  </a>
                </li>
              )}

              {whatsappUrl && (
                <li className="flex items-center gap-2.5 min-w-0">
                  <MessageSquare className="w-4 h-4 text-[#D4A85A] shrink-0" />
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', '/footer')}
                    className="min-w-0 text-slate-300 hover:text-[#D4A85A] transition-colors"
                  >
                    Message on WhatsApp
                  </a>
                </li>
              )}

              {companyInfo.officeAddress && (
                <li className="flex items-start gap-2.5 min-w-0">
                  <MapPin className="w-4 h-4 text-[#D4A85A] mt-0.5 shrink-0" />
                  <span className="min-w-0 break-words">{companyInfo.officeAddress}</span>
                </li>
              )}

              {companyInfo.businessHours && (
                <li className="flex items-start gap-2.5 min-w-0">
                  <Clock className="w-4 h-4 text-[#D4A85A] mt-0.5 shrink-0" />
                  <span className="min-w-0 break-words">{companyInfo.businessHours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-7 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-slate-400 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} MJ Travel &amp; Tours. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-2">
            <Link to="/booking-and-cancellation-policy" className="hover:text-[#D4A85A] transition-colors">
              Booking &amp; Cancellation Policy
            </Link>
            <Link to="/privacy-policy" className="hover:text-[#D4A85A] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#D4A85A] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
