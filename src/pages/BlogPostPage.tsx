import { useMemo } from 'react';
import { ArrowLeft, ArrowRight, Calculator } from 'lucide-react';
import { getArticleBySlug, getRelatedArticles } from '../data/articles';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { SeoHead } from '../components/SeoHead';
import { navigateTo } from '../lib/router';
import { SITE_NAME, SITE_URL, canonicalUrl } from '../lib/site';

interface BlogPostPageProps {
  slug: string;
  onTryExpression: (expr: string) => void;
}

export function BlogPostPage({ slug, onTryExpression }: BlogPostPageProps) {
  const article = getArticleBySlug(slug);
  const related = useMemo(
    () => (article ? getRelatedArticles(article.relatedSlugs) : []),
    [article]
  );

  const jsonLd = useMemo(() => {
    if (!article) return [];
    const postUrl = canonicalUrl(`/blog/${article.slug}`);
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.metaDescription,
        datePublished: article.publishedDate,
        dateModified: article.publishedDate,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': postUrl,
        },
        author: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl('/blog') },
          { '@type': 'ListItem', position: 3, name: article.title, item: postUrl },
        ],
      },
    ];
  }, [article]);

  if (!article) {
    return (
      <>
        <SeoHead
          title="Article Not Found | Math Solver"
          description="The requested maths guide could not be found. Browse all guides or open the free Math Solver."
          path="/blog"
        />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <h1 className="text-2xl font-bold text-slate-900">Article not found</h1>
          <p className="mt-3 text-slate-600">
            We could not find a guide matching that address. Browse all ten maths guides below or
            return to the solver.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/blog');
              }}
              className="inline-flex h-11 items-center rounded-lg bg-sky-600 px-5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Browse all guides
            </a>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="inline-flex h-11 items-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Open Math Solver
            </a>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={article.metaTitle}
        description={article.metaDescription}
        path={`/blog/${article.slug}`}
        ogType="article"
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/');
                }}
                className="hover:text-slate-900 transition-colors"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/blog');
                }}
                className="hover:text-slate-900 transition-colors"
              >
                Blog
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-slate-800 font-medium truncate max-w-xs sm:max-w-md">
              {article.title}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 items-start">
          {/* Article Body */}
          <article className="lg:col-span-8">
            <header className="border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-sky-700">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.publishedDate}>Published {article.publishedDate}</time>
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl leading-tight">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {article.excerpt}
              </p>
            </header>

            <div className="mt-8 space-y-5 text-[15px] sm:text-base leading-[1.75] text-slate-700">
              {article.blocks.map((block, idx) => {
                if (block.type === 'p') {
                  return <p key={idx}>{block.text}</p>;
                }

                if (block.type === 'h2') {
                  return (
                    <h2
                      key={idx}
                      className="pt-4 text-2xl font-bold tracking-tight text-slate-900"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === 'h3') {
                  return (
                    <h3
                      key={idx}
                      className="pt-2 text-lg font-semibold text-slate-900"
                    >
                      {block.text}
                    </h3>
                  );
                }

                if (block.type === 'list') {
                  return (
                    <ul key={idx} className="space-y-2.5 pl-5 list-disc marker:text-sky-600">
                      {block.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="pl-1">
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === 'formula') {
                  return (
                    <div
                      key={idx}
                      className="my-4 rounded-xl border border-slate-200 bg-white p-5"
                    >
                      {block.title && (
                        <p className="text-xs font-semibold text-slate-500 mb-2.5">
                          {block.title}
                        </p>
                      )}
                      <div className="space-y-1.5 font-math text-sm sm:text-[15px] text-slate-900 overflow-x-auto">
                        {block.lines.map((line, lIdx) => (
                          <div key={lIdx} className="whitespace-pre-wrap">
                            {line}
                          </div>
                        ))}
                      </div>
                      {block.note && (
                        <p className="mt-3 text-xs leading-relaxed text-slate-500">
                          {block.note}
                        </p>
                      )}
                    </div>
                  );
                }

                if (block.type === 'example') {
                  return (
                    <div
                      key={idx}
                      className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                        <div>
                          <span className="text-xs font-semibold text-sky-700">Worked Example</span>
                          <h3 className="text-base font-semibold text-slate-900 mt-0.5">
                            {block.title}
                          </h3>
                        </div>
                        {block.tryExpr && (
                          <button
                            type="button"
                            onClick={() => onTryExpression(block.tryExpr!)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-50 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                          >
                            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Try in Solver</span>
                          </button>
                        )}
                      </div>

                      <p className="mt-3 text-sm font-medium text-slate-800">{block.problem}</p>

                      <ol className="mt-3 space-y-2 text-sm text-slate-700">
                        {block.steps.map((step, sIdx) => (
                          <li key={sIdx} className="flex gap-2.5">
                            <span className="font-math text-xs font-semibold text-slate-400 mt-0.5 shrink-0">
                              {sIdx + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>

                      <div className="mt-4 pt-3 border-t border-slate-200 text-sm">
                        <span className="font-semibold text-slate-900">Answer: </span>
                        <span className="font-math font-semibold text-emerald-700">
                          {block.answer}
                        </span>
                      </div>
                    </div>
                  );
                }

                if (block.type === 'callout') {
                  return (
                    <div
                      key={idx}
                      className="my-5 rounded-xl border border-sky-200 bg-sky-50/60 p-5"
                    >
                      <p className="text-sm font-semibold text-sky-950">{block.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-sky-900/90">
                        {block.text}
                      </p>
                    </div>
                  );
                }

                if (block.type === 'link') {
                  return (
                    <a
                      key={idx}
                      href={block.to}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(block.to);
                      }}
                      className="group block rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-sky-300"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-sky-700 group-hover:text-sky-800">
                          {block.label}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-sky-600 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{block.description}</p>
                    </a>
                  );
                }

                return null;
              })}
            </div>

            <div className="mt-10">
              <AdPlaceholder variant="inline" />
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/blog');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-slate-900"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All maths guides</span>
              </a>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800"
              >
                <span>Open Math Solver</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-sm font-semibold text-slate-900">Try problems instantly</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Check your homework or test equations from this guide inside the free browser-based
                solver.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('/')}
                className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-lg bg-sky-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
              >
                Open Math Solver
              </button>
            </div>

            <AdPlaceholder variant="rectangle" />

            {related.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="text-sm font-semibold text-slate-900">Related guides</h2>
                <ul className="mt-3 divide-y divide-slate-100">
                  {related.map((rel) => (
                    <li key={rel.slug} className="py-3 first:pt-1 last:pb-0">
                      <a
                        href={`/blog/${rel.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(`/blog/${rel.slug}`);
                        }}
                        className="group block"
                      >
                        <span className="block text-sm font-medium text-slate-800 group-hover:text-sky-700 transition-colors leading-snug">
                          {rel.title}
                        </span>
                        <span className="mt-1 block text-xs text-slate-500">
                          {rel.category} · {rel.readTime}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
