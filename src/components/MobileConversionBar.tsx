import { MessageSquare, Phone, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import { trackEvent } from '../utils/analytics.ts';

export function MobileConversionBar() {
  const { buildWhatsAppUrl, buildPhoneHref } = useSiteContent();
  const whatsappUrl = buildWhatsAppUrl('Hello MJ Travel & Tours, I would like to inquire about a tour package.');
  const phoneHref = buildPhoneHref();

  return (
    <nav
      aria-label="Quick travel inquiry actions"
      className="md:hidden fixed bottom-0 inset-x-0 w-full z-40 bg-[#0B2545] text-white border-t border-white/15 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(11,37,69,0.2)]"
    >
      <div className="grid grid-cols-3 h-[60px] divide-x divide-white/15">
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', 'mobile_sticky_bar')}
            className="min-w-0 inline-flex items-center justify-center gap-1.5 px-2 text-[13px] font-semibold text-[#D4A85A] hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <Link
            to="/contact?channel=whatsapp#inquiry-form"
            className="min-w-0 inline-flex items-center justify-center gap-1.5 px-2 text-[13px] font-semibold text-[#D4A85A] hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </Link>
        )}

        {phoneHref ? (
          <a
            href={phoneHref}
            onClick={() => trackEvent('phone_click', 'mobile_sticky_bar')}
            className="min-w-0 inline-flex items-center justify-center gap-1.5 px-2 text-[13px] font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call Desk</span>
          </a>
        ) : (
          <Link
            to="/contact#inquiry-form"
            className="min-w-0 inline-flex items-center justify-center gap-1.5 px-2 text-[13px] font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call Desk</span>
          </Link>
        )}

        <Link
          to="/contact#inquiry-form"
          className="min-w-0 inline-flex items-center justify-center gap-1.5 px-2 text-[13px] font-semibold bg-[#D4A85A] text-[#0B2545] hover:bg-[#e0b972] transition-colors whitespace-nowrap"
        >
          <Send className="w-4 h-4 shrink-0" />
          <span>Plan Trip</span>
        </Link>
      </div>
    </nav>
  );
}
