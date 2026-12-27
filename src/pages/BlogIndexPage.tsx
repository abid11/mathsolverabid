import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ALL_ARTICLES } from '../data/articles';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { SeoHead } from '../components/SeoHead';
import { navigateTo } from '../lib/router';
import { SITE_URL, canonicalUrl } from '../lib/site';

export function BlogIndexPage() {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(ALL_ARTICLES.map((a) => a.category)));
    return ['All', ...unique];
  }, []);

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return ALL_ARTICLES;
    return ALL_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Maths Guides & Blog — Math Solver',
        description:
          'Ten in-depth maths guides covering linear equations, quadratic formula, PEMDAS, word problems, fractions, percentages, exponents, trigonometry, and exam study tips.',
        url: canonicalUrl('/blog'),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl('/blog') },
        ],
      },
    ],
    []
  );

  return (
    <>
      <SeoHead
        title="Maths Blog & Step-by-Step Guides | Math Solver"
        description="Read 10 free, in-depth maths guides covering linear equations, quadratic formula, order of operations, percentages, exponents, trigonometry, and exam revision."
        path="/blog"
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <ol className="flex items-center gap-2">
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
            <li aria-current="page" className="text-slate-800 font-medium">
              Blog
            </li>
          </ol>
        </nav>

        <header className="mt-5 max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Maths guides &amp; worked examples
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Practical tutorials written to explain the reasoning behind every formula, with clear
            worked examples you can test directly in the solver.
          </p>
        </header>

        {/* Interactive category filter control */}
        <div
          role="group"
          aria-label="Filter articles by topic"
          className="mt-8 flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1.5 w-fit"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-sky-300"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-sky-700">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.publishedDate}>{article.publishedDate}</time>
                </div>

                <h2 className="mt-3 text-xl font-semibold leading-snug text-slate-900 group-hover:text-sky-700 transition-colors">
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/blog/${article.slug}`);
                    }}
                    className="focus:outline-none focus-visible:underline"
                  >
                    {article.title}
                  </a>
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <a
                  href={`/blog/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/blog/${article.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  <span>Read full guide</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <AdPlaceholder variant="leaderboard" />
        </div>
      </div>
    </>
  );
}
