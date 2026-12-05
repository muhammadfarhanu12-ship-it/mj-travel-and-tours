import { ArrowLeft, Calendar, Check, Clock, Compass, HelpCircle, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { PackageCard } from '../components/PackageCard.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import type { TourCategorySlug } from '../types/travel.ts';

interface DestinationDetailPageProps {
  category: Exclude<TourCategorySlug, 'umrah'>;
}

export function DestinationDetailPage({ category }: DestinationDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { content } = useSiteContent();

  const destination = content.destinations.find((d) => d.slug === slug && d.category === category);
  const backPath = category === 'domestic' ? '/domestic-tours' : '/international-tours';
  const backLabel = category === 'domestic' ? 'Domestic Tours' : 'International Tours';
  const inquiryCategory = category === 'domestic' ? 'Domestic Tours' : 'International Tours';

  if (!destination) {
    return (
      <>
        <SeoHead
          title="Destination Not Found | MJ Travel & Tours"
          description="The requested destination guide could not be found."
          canonicalPath={`${backPath}/${slug || ''}`}
          robots="noindex, follow"
        />
        <section className="max-w-3xl mx-auto px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-semibold text-[#0B2545]">Destination Not Found</h1>
          <p className="text-sm text-[#172033]/75 mt-3">
            The requested travel guide could not be located. Please browse our available destinations below.
          </p>
          <Link
            to={backPath}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {backLabel}
          </Link>
        </section>
      </>
    );
  }

  const relatedPackages = content.packages.filter((p) => p.destinationSlug === destination.slug);
  const relatedDestinations = content.destinations.filter((d) => destination.relatedSlugs.includes(d.slug));
  const relatedArticles = content.articles.filter((a) => a.relatedDestinationSlugs.includes(destination.slug));

  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: destination.name,
      description: destination.description,
      url: `https://mjtravelandtours.com${backPath}/${destination.slug}`
    }
  ];

  if (destination.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: destination.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    });
  }

  return (
    <>
      <SeoHead
        title={destination.seoTitle}
        description={destination.seoDescription}
        canonicalPath={`${backPath}/${destination.slug}`}
        ogImage={destination.imageUrl}
        structuredData={schemas}
      />

      <section className="bg-[#0B2545] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex flex-wrap items-center gap-2 mb-6">
            <Link to="/" className="hover:text-[#D4A85A]">
              Home
            </Link>
            <span>/</span>
            <Link to={backPath} className="hover:text-[#D4A85A]">
              {backLabel}
            </Link>
            <span>/</span>
            <span className="text-[#D4A85A]">{destination.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#D4A85A]">
                {destination.regionLabel} · {destination.country}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 text-balance">
                {destination.name} Tour Packages &amp; Guide
              </h1>
              <p className="text-lg text-slate-200 mt-3">{destination.tagline}</p>
              <p className="text-sm text-slate-300 mt-4 leading-relaxed">{destination.description}</p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/15">
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#D4A85A] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-white">Best Time to Visit</p>
                    <p className="text-xs text-slate-300 mt-0.5">{destination.bestTravelSeason}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#D4A85A] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-white">Recommended Duration</p>
                    <p className="text-xs text-slate-300 mt-0.5">{destination.recommendedDuration}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DestinationVisual
                imageUrl={destination.imageUrl}
                imageAlt={destination.imageAlt}
                title={destination.name}
                subtitle={destination.country}
                visualVariant={destination.visualVariant}
                className="aspect-[4/3] rounded-2xl border border-white/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0B2545] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#B68A3E]" />
                Location, Routes &amp; Accessibility
              </h2>
              <p className="text-sm text-[#172033]/85 leading-relaxed">{destination.locationAndAccess}</p>
              <ul className="space-y-2 pt-2 border-t border-slate-100">
                {destination.travelRoutes.map((route, idx) => (
                  <li key={idx} className="text-xs text-[#172033]/80 leading-relaxed flex items-start gap-2">
                    <span className="text-[#B68A3E] font-semibold">•</span>
                    <span>{route}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#0B2545]">Important Attractions</h2>
              <ul className="mt-4 space-y-3">
                {destination.highlights.map((item, idx) => (
                  <li key={idx} className="text-sm text-[#172033]/85 flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#B68A3E] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#0B2545]">Sample Day-by-Day Itinerary</h2>
              <p className="text-xs text-[#172033]/70 mt-1">
                Every itinerary can be adjusted for your departure city, pacing, and group preferences.
              </p>
              <div className="mt-6 space-y-5">
                {destination.itinerary.map((step) => (
                  <div key={step.day} className="pb-5 border-b border-slate-100 last:border-b-0 last:pb-0">
                    <p className="text-xs font-semibold text-[#B68A3E]">{step.day}</p>
                    <h3 className="font-display text-lg font-semibold text-[#0B2545] mt-1">{step.title}</h3>
                    <p className="text-sm text-[#172033]/80 mt-1 leading-relaxed">{step.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0B2545]">
                Accommodation, Families &amp; Budget Factors
              </h2>
              <div>
                <h3 className="text-sm font-semibold text-[#0B2545]">Accommodation Considerations</h3>
                <p className="text-sm text-[#172033]/80 mt-1 leading-relaxed">
                  {destination.accommodationConsiderations}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-sm font-semibold text-[#0B2545]">Family Travel Suitability</h3>
                <p className="text-sm text-[#172033]/80 mt-1 leading-relaxed">{destination.familyTravelInfo}</p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-sm font-semibold text-[#0B2545]">Budget &amp; Quotation Guidance</h3>
                <p className="text-sm text-[#172033]/80 mt-1 leading-relaxed">{destination.budgetGuidance}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#0B2545] flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#B68A3E]" />
                Practical Travel Tips
              </h2>
              <ul className="mt-4 space-y-2.5">
                {destination.travelNotes.map((note, idx) => (
                  <li key={idx} className="text-sm text-[#172033]/80 leading-relaxed">
                    • {note}
                  </li>
                ))}
              </ul>
            </div>

            {destination.faqs.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#0B2545] flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#B68A3E]" />
                  Frequently Asked Questions
                </h2>
                <div className="mt-5 space-y-5">
                  {destination.faqs.map((faq) => (
                    <div key={faq.question} className="pb-4 border-b border-slate-100 last:border-b-0 last:pb-0">
                      <h3 className="text-sm font-semibold text-[#0B2545]">{faq.question}</h3>
                      <p className="text-sm text-[#172033]/80 mt-1.5 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <InquiryForm
                defaultDestination={destination.name}
                defaultCategory={inquiryCategory}
                sourcePage={`${backPath}/${destination.slug}`}
                compact
                heading={`Inquire About ${destination.name}`}
                subheading="Share your dates and traveler count for a custom quote."
              />
            </div>
          </div>
        </div>

        {relatedPackages.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545] mb-6">
              Tour Packages for {destination.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </div>
        )}

        {(relatedDestinations.length > 0 || relatedArticles.length > 0) && (
          <div className="mt-14 pt-10 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedDestinations.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0B2545] mb-3">Nearby &amp; Related Destinations</h2>
                <ul className="space-y-2 text-sm">
                  {relatedDestinations.map((rel) => (
                    <li key={rel.id}>
                      <Link
                        to={`${rel.category === 'domestic' ? '/domestic-tours' : '/international-tours'}/${rel.slug}`}
                        className="text-[#0B2545] font-medium hover:text-[#B68A3E] underline"
                      >
                        {rel.name} — {rel.tagline}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {relatedArticles.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0B2545] mb-3">Helpful Travel Guides</h2>
                <ul className="space-y-2 text-sm">
                  {relatedArticles.map((art) => (
                    <li key={art.id}>
                      <Link to={`/blog/${art.slug}`} className="text-[#0B2545] font-medium hover:text-[#B68A3E] underline">
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </section>
    </>
  );
}
