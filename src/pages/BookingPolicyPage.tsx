import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';

export function BookingPolicyPage() {
  const { content } = useSiteContent();

  return (
    <>
      <SeoHead
        title="Booking, Cancellation & Refund Policy | MJ Travel & Tours"
        description="Transparent quotation confirmation, supplier change, cancellation, and refund policy at MJ Travel & Tours."
        canonicalPath="/booking-and-cancellation-policy"
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-10 lg:p-12 space-y-6">
          <div className="border-b border-slate-100 pb-6">
            <p className="text-xs font-semibold text-[#B68A3E] tabular-nums">
              Last Updated: {content.companyInfo.bookingPolicyUpdatedAt}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] mt-2">
              Booking, Cancellation &amp; Refund Policy
            </h1>
          </div>

          <div className="space-y-5 text-sm text-[#172033]/85 leading-relaxed">
            <h2 className="font-display text-xl font-semibold text-[#0B2545]">1. Quotations &amp; Confirmation</h2>
            <p>
              Website tour summaries and package outlines are provided for trip planning. Submitting an inquiry does
              not lock airfares or hotel inventory. Bookings become confirmed only after written itinerary confirmation
              and verified booking payment per the agreed invoice.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#0B2545]">2. Airline, Hotel &amp; Visa Suppliers</h2>
            <p>
              International flights, domestic northern air sectors (Gilgit/Skardu), Saudi Umrah hotels, and visa fees
              are governed by the respective airline, hotel, or embassy rules. Non-refundable tickets or peak-season
              hotel bookings carry supplier-imposed change or cancellation terms that are disclosed in writing before
              payment.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#0B2545]">3. Cancellations &amp; Weather Adjustments</h2>
            <p>
              For Northern Pakistan road or flight itineraries affected by landslides, snow closures, or CAA weather
              cancellations, our team coordinates alternative routes or hotel adjustments transparently against actual
              recoverable supplier refunds.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#0B2545]">4. Visa Guidance &amp; Refusals</h2>
            <p>
              Embassy and government visa fees paid on an applicant’s behalf are non-refundable once submitted,
              regardless of embassy outcome.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
