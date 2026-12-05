import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import { getArticleMedia } from '../utils/mediaLibrary.ts';

export function BlogPage() {
  const { content } = useSiteContent();
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = ['All', 'Pakistan Destinations', 'Umrah Planning', 'International Travel', 'Visa Guides'];
  const filteredArticles = content.articles.filter(
    (a) => categoryFilter === 'All' || a.category === categoryFilter
  );

  return (
    <>
      <SeoHead
        title="Pakistan & International Travel Guides | MJ Travel & Tours"
        description="Practical, research-backed travel guides for Hunza, Skardu, Northern Pakistan, Umrah preparation, packing checklists, Dubai, Turkey, and Pakistani visa applications."
        canonicalPath="/blog"
      />

      <section className="bg-[#0B2545] text-white py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#D4A85A]">Editorial Travel Library</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold mt-2 text-balance">
            Pakistan, Umrah &amp; International Travel Guides
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Route notes, packing checklists, and visa preparation guides reviewed by our planning desk to help travelers
            prepare realistic itineraries.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-1 p-1 bg-white rounded-lg border border-slate-200 mb-8 w-full sm:w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                categoryFilter === cat ? 'bg-[#0B2545] text-white' : 'text-[#172033]/75 hover:text-[#0B2545]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => {
            const media = getArticleMedia(article.slug, article.category, article.title);
            return (
              <article
                key={article.id}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <DestinationVisual
                    imageUrl={media.imageUrl}
                    imageAlt={media.imageAlt}
                    title={article.category}
                    visualVariant={media.visualVariant}
                    className="aspect-[16/9] w-full"
                  />
                  <div className="p-6">
                    <p className="text-xs font-medium text-[#172033]/60">
                      <span className="text-[#B68A3E] font-semibold">{article.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{article.readingTime}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">Updated {article.updatedAt}</span>
                    </p>
                    <h2 className="font-display text-xl font-semibold text-[#0B2545] mt-2.5 leading-snug">
                      <Link to={`/blog/${article.slug}`} className="hover:text-[#B68A3E] transition-colors">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#172033]/80 mt-3 leading-relaxed">{article.directAnswer}</p>
                  </div>
                </div>

                <div className="mx-6 mb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#172033]/65">{article.authorName}</span>
                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2545] hover:text-[#B68A3E] whitespace-nowrap"
                  >
                    Read Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
