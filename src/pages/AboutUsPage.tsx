import { ArrowRight, Check, MapPin, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';

export function AboutUsPage() {
  const { content } = useSiteContent();
  const { companyInfo } = content;

  return (
    <>
      <SeoHead
        title="About MJ Travel & Tours – Our Mission, Services & Approach"
        description="Learn about MJ Travel & Tours, our mission, domestic Pakistan tours, Umrah travel planning, international holiday packages, and customer-first approach."
        canonicalPath="/about-us"
      />

      {/* Header */}
      <section className="bg-[#0B2545] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#D4A85A]">About MJ Travel &amp; Tours</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 text-balance">
              Dedicated Travel Planning Built Around Clarity and Care
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              {companyInfo.introduction}
            </p>
          </div>
          <div className="lg:col-span-5">
            <DestinationVisual
              imageUrl="/src/assets/images/dest_murree_galiyat_hills_1796384284935.jpg"
              imageAlt="Misty pine ridges across Murree and Galiyat mountains at sunrise in Pakistan"
              title="MJ Travel & Tours"
              visualVariant="photo"
              className="aspect-[4/3] rounded-2xl border border-white/10"
              priority
            />
          </div>
        </div>
      </section>

      {/* Mission, Vision, Approach */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <p className="text-xs font-semibold text-[#B68A3E]">01 · Mission</p>
            <h2 className="font-display text-2xl font-semibold text-[#0B2545] mt-2">Our Mission</h2>
            <p className="text-sm text-[#172033]/80 mt-3 leading-relaxed">{companyInfo.mission}</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <p className="text-xs font-semibold text-[#B68A3E]">02 · Vision</p>
            <h2 className="font-display text-2xl font-semibold text-[#0B2545] mt-2">Our Vision</h2>
            <p className="text-sm text-[#172033]/80 mt-3 leading-relaxed">{companyInfo.vision}</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-8">
            <p className="text-xs font-semibold text-[#B68A3E]">03 · Core Scope</p>
            <h2 className="font-display text-2xl font-semibold text-[#0B2545] mt-2">Travel Services We Offer</h2>
            <ul className="mt-5 space-y-3">
              {companyInfo.servicesOverview.map((service, idx) => (
                <li key={idx} className="text-sm text-[#172033]/85 flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#B68A3E] mt-0.5 shrink-0" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#B68A3E]">04 · Customer Care</p>
              <h2 className="font-display text-2xl font-semibold text-[#0B2545] mt-2">
                Our Customer Service Approach
              </h2>
              <p className="text-sm text-[#172033]/80 mt-3 leading-relaxed">{companyInfo.customerApproach}</p>
            </div>

            {companyInfo.officeAddress && (
              <div className="mt-6 pt-5 border-t border-slate-100 text-xs text-[#172033]/75">
                <strong className="text-[#0B2545]">Verified Office Location:</strong> {companyInfo.officeAddress}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Reasons to Choose Us */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#0B2545] mb-10">
            Reasons Travelers Work With Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companyInfo.whyChooseUs.map((reason, idx) => (
              <div key={reason.title} className="pt-4 border-t border-slate-200">
                <p className="text-xs font-semibold text-[#B68A3E] tabular-nums">0{idx + 1}</p>
                <h3 className="font-display text-xl font-semibold text-[#0B2545] mt-1.5">{reason.title}</h3>
                <p className="text-sm text-[#172033]/75 mt-2 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E-E-A-T Editorial & Planning Team + Pakistan Service Coverage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#B68A3E] flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            Editorial &amp; Planning Desk
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#0B2545] mt-2">
            Who Prepares &amp; Reviews Our Travel Guidance
          </h2>
          <div className="mt-5 space-y-4">
            {companyInfo.teamConsultants.map((member) => (
              <div key={member.name} className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200/80">
                <p className="text-sm font-semibold text-[#0B2545]">{member.name}</p>
                <p className="text-xs font-medium text-[#B68A3E] mt-0.5">
                  {member.role} · {member.focusArea}
                </p>
                <p className="text-xs text-[#172033]/80 mt-2 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#B68A3E] flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              Pakistan Travel Coverage
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0B2545] mt-2">Cities We Coordinate Departures For</h2>
            <p className="text-xs text-[#172033]/75 mt-2 leading-relaxed">
              We support domestic departures, Umrah flights, and international consultations for travelers across major
              Pakistani cities and overseas communities:
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-xs font-medium text-[#0B2545]">
              {companyInfo.serviceCitiesPakistan.map((city) => (
                <li key={city} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A85A] shrink-0" />
                  <span>{city}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#B68A3E] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              Transparency &amp; Policies
            </p>
            <h2 className="font-display text-xl font-semibold text-[#0B2545] mt-2">Review Our Standards</h2>
            <ul className="mt-4 space-y-2 text-xs font-semibold text-[#0B2545]">
              <li>
                <Link to="/booking-and-cancellation-policy" className="underline hover:text-[#B68A3E]">
                  Booking, Quotation &amp; Cancellation Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="underline hover:text-[#B68A3E]">
                  Privacy Policy &amp; Inquiry Data Protection
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="underline hover:text-[#B68A3E]">
                  Terms &amp; Conditions of Travel Planning
                </Link>
              </li>
              <li>
                <Link to="/blog" className="underline hover:text-[#B68A3E]">
                  Travel Guides &amp; Editorial Updates
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-center">
        <h2 className="font-display text-3xl font-semibold text-[#0B2545]">Have a Journey in Mind?</h2>
        <p className="text-sm text-[#172033]/75 mt-2 max-w-xl mx-auto">
          Reach out to discuss domestic Pakistan itineraries, upcoming Umrah dates, or international holiday quotes.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact#inquiry-form"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded-lg transition-colors"
          >
            Contact Our Travel Team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
