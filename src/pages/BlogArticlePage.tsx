import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DestinationVisual } from '../components/DestinationVisual.tsx';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useSiteContent } from '../context/SiteContentContext.tsx';
import { getArticleMedia } from '../utils/mediaLibrary.ts';

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { content } = useSiteContent();

  const article = content.articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <>
        <SeoHead
          title="Guide Not Found | MJ Travel & Tours"
          description="The requested travel guide could not be found."
          canonicalPath={`/blog/${slug || ''}`}
          robots="noindex, follow"
        />
        <section className="max-w-3xl mx-auto px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-semibold text-[#0B2545]">Travel Guide Not Found</h1>
          <p className="text-sm text-[#172033]/75 mt-3">Browse all available travel guides in our editorial library.</p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            All Travel Guides
          </Link>
        </section>
      </>
    );
  }

  const articleMedia = getArticleMedia(article.slug, article.category, article.title);

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        canonicalPath={`/blog/${article.slug}`}
        ogType="article"
        ogImage={articleMedia.imageUrl}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.seoDescription,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          author: { '@type': 'Organization', name: article.authorName },
          publisher: { '@type': 'Organization', name: 'MJ Travel & Tours', url: 'https://mjtravelandtours.com' }
        }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <nav aria-label="Breadcrumb" className="text-xs text-[#172033]/65 flex flex-wrap items-center gap-2 mb-6">
          <Link to="/" className="hover:text-[#0B2545]">
            Home
          </Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-[#0B2545]">
            Travel Guides
          </Link>
          <span>/</span>
          <span className="text-[#0B2545] font-medium">{article.title}</span>
        </nav>

        <header className="pb-8 border-b border-slate-200">
          <p className="text-xs font-semibold text-[#B68A3E]">
            {article.category} · {article.readingTime}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B2545] mt-2 leading-tight text-balance">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#172033]/70">
            <span>
              <strong>Author:</strong> {article.authorName} ({article.authorRole})
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong>Reviewed by:</strong> {article.reviewerName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              <strong>Updated:</strong> {article.updatedAt}
            </span>
          </div>
        </header>

        <div className="mt-8">
          <DestinationVisual
            imageUrl={articleMedia.imageUrl}
            imageAlt={articleMedia.imageAlt}
            title={article.title}
            subtitle={article.category}
            visualVariant={articleMedia.visualVariant}
            className="aspect-[16/9] w-full rounded-2xl border border-slate-200"
            priority
          />
        </div>

        {/* Direct AEO Answer Lead */}
        <div className="mt-8 bg-white rounded-xl border border-slate-200 p-6">
          <p className="text-xs font-semibold text-[#B68A3E]">Quick Summary</p>
          <p className="text-base text-[#0B2545] font-medium mt-1.5 leading-relaxed">{article.directAnswer}</p>
        </div>

        {/* Main Sections */}
        <div className="mt-8 space-y-8 bg-white rounded-2xl border border-slate-200 p-5 sm:p-10">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#0B2545]">{sec.heading}</h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-sm sm:text-base text-[#172033]/85 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2 pt-2">
                  {sec.bullets.map((b, i) => (
                    <li key={i} className="text-sm text-[#172033]/85 flex items-start gap-2.5">
                      <span className="text-[#B68A3E] font-semibold">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {article.comparisonTable && (
            <section className="pt-4">
              <h2 className="font-display text-2xl font-semibold text-[#0B2545] mb-3">
                {article.comparisonTable.caption}
              </h2>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full min-w-[520px] text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#0B2545] text-white">
                      {article.comparisonTable.headers.map((h) => (
                        <th key={h} className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {article.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="odd:bg-white even:bg-[#F5F7FA]">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 text-[#172033]/85">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {article.sources.length > 0 && (
            <section className="pt-6 border-t border-slate-100">
              <h2 className="text-sm font-semibold text-[#0B2545]">Authoritative References</h2>
              <ul className="mt-2 space-y-1.5">
                {article.sources.map((src) => (
                  <li key={src.url} className="text-xs">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#0B2545] hover:text-[#B68A3E] underline"
                    >
                      {src.label}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <Link
              to={article.relatedServicePath}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded-lg transition-colors"
            >
              {article.relatedServiceLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/blog" className="text-xs font-semibold text-[#0B2545] hover:text-[#B68A3E] underline">
              Back to All Guides
            </Link>
          </div>
        </div>

        <div className="mt-12">
          <InquiryForm
            defaultDestination={article.title}
            defaultCategory="General Inquiry"
            sourcePage={`/blog/${article.slug}`}
            heading="Need Help Planning This Trip?"
            subheading="Share your dates and traveler count for customized guidance."
          />
        </div>
      </article>
    </>
  );
}
