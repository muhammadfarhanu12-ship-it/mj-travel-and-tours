import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const { content } = useSiteContent();
  const isPrivacy = type === 'privacy';
  const lastUpdated = isPrivacy ? content.companyInfo.privacyUpdatedAt : content.companyInfo.termsUpdatedAt;

  return (
    <>
      <SeoHead
        title={`${isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'} | MJ Travel & Tours`}
        description={`${isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'} for MJ Travel & Tours (mjtravelandtours.com).`}
        canonicalPath={isPrivacy ? '/privacy-policy' : '/terms-and-conditions'}
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-10 lg:p-12 space-y-6">
          <div className="border-b border-slate-100 pb-6">
            <p className="text-xs font-semibold text-[#B68A3E]">
              Last Updated: <span className="tabular-nums">{lastUpdated}</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] mt-2">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h1>
          </div>

          {isPrivacy ? (
            <div className="space-y-5 text-sm text-[#172033]/85 leading-relaxed">
              <p>
                MJ Travel &amp; Tours (https://mjtravelandtours.com) respects your privacy. Information you provide
                through our travel inquiry and feedback forms—such as your name, email address, phone/WhatsApp number,
                preferred destination, travel dates, and group size—is used solely to prepare travel quotations and
                respond to your request.
              </p>
              <h2 className="font-display text-xl font-semibold text-[#0B2545] pt-2">Data Handling &amp; Retention</h2>
              <p>
                Inquiry records are stored securely on our server for customer follow-up and agency coordination. We do
                not sell or rent personal inquiry information to third-party marketers.
              </p>
              <h2 className="font-display text-xl font-semibold text-[#0B2545] pt-2">External Links</h2>
              <p>
                Our Visa Information page links directly to official embassy, consulate, and government immigration
                portals. Those external websites operate under their own privacy policies and terms.
              </p>
            </div>
          ) : (
            <div className="space-y-5 text-sm text-[#172033]/85 leading-relaxed">
              <p>
                By using MJ Travel &amp; Tours (https://mjtravelandtours.com) and submitting an inquiry, you acknowledge
                that all tour descriptions, itineraries, and sample package details are provided for planning and
                quotation purposes.
              </p>
              <h2 className="font-display text-xl font-semibold text-[#0B2545] pt-2">Quotations &amp; Availability</h2>
              <p>
                Submitting an inquiry form does not create a confirmed airline ticket, hotel reservation, or tour
                booking. All pricing, hotel availability, flight schedules, and transport arrangements are confirmed only
                in an official written quotation and subsequent booking agreement.
              </p>
              <h2 className="font-display text-xl font-semibold text-[#0B2545] pt-2">Visa Policy Disclaimer</h2>
              <p>
                Visa information is provided for general guidance and may change without notice. Final visa
                requirements, fees, processing times, and approval decisions are determined solely by the relevant
                embassy, consulate, or immigration authority.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
