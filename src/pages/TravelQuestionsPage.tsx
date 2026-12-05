import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';

export function TravelQuestionsPage() {
  const { content } = useSiteContent();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Domestic Tours', 'Umrah', 'Visas & Documents', 'Booking & Planning'];
  const filtered = content.aeoQuestions.filter((q) => activeCategory === 'All' || q.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Pakistan Travel, Umrah & Visa Questions Answered | MJ Travel & Tours"
        description="Direct answers to frequently asked questions about Hunza tour costs, best seasons, Skardu duration, Umrah inclusions, and Pakistani visa applications."
        canonicalPath="/travel-questions"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: content.aeoQuestions.map((q) => ({
            '@type': 'Question',
            name: q.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${q.directAnswer} ${q.details.join(' ')}`
            }
          }))
        }}
      />

      <section className="bg-[#0B2545] text-white py-14 lg:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#D4A85A]">Answer Engine Knowledge Base</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 text-balance">
            Pakistan Travel, Umrah &amp; Visa Questions Answered
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Clear, direct guidance on trip planning from Pakistan—covering seasonal road access, Umrah package
            components, visa requirements, and quotation policies.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-1 p-1 bg-white rounded-lg border border-slate-200 mb-8 w-full sm:w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === cat ? 'bg-[#0B2545] text-white' : 'text-[#172033]/75 hover:text-[#0B2545]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {filtered.map((item) => (
            <article key={item.id} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
              <p className="text-xs font-semibold text-[#B68A3E]">{item.category}</p>
              <h2 className="font-display text-2xl font-semibold text-[#0B2545]">{item.question}</h2>
              <p className="text-sm sm:text-base text-[#172033] font-medium leading-relaxed">{item.directAnswer}</p>
              <ul className="space-y-2 pt-2 border-t border-slate-100">
                {item.details.map((detail, idx) => (
                  <li key={idx} className="text-sm text-[#172033]/80 flex items-start gap-2.5 leading-relaxed">
                    <span className="text-[#B68A3E] font-semibold">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              {item.sourceNote && <p className="text-xs text-[#172033]/65">{item.sourceNote}</p>}
              <div className="pt-2">
                <Link
                  to={item.relatedLinkPath}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2545] hover:text-[#B68A3E]"
                >
                  {item.relatedLinkLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <InquiryForm
            defaultCategory="General Inquiry"
            sourcePage="/travel-questions"
            heading="Have a Specific Travel Question?"
            subheading="Ask our travel desk directly for routes, dates, or document guidance."
          />
        </div>
      </section>
    </>
  );
}
