import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { MathSolverTool } from '../components/MathSolverTool';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { RecommendedSection } from '../components/RecommendedSection';
import { SeoHead } from '../components/SeoHead';
import { HOME_FAQS } from '../data/faq';
import { ALL_ARTICLES } from '../data/articles';
import { navigateTo } from '../lib/router';
import { SITE_URL, canonicalUrl } from '../lib/site';

interface HomePageProps {
  prefillExpr?: string;
  onPrefillConsumed?: () => void;
  focusTrigger?: number;
}

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Type or tap your problem',
    description:
      'Enter arithmetic expressions like 12*(3+4)^2, percentages like 15% of 200, or equations like 2x+5=15 and x^2-5x+6=0 using your keyboard or the mobile keypad.',
  },
  {
    step: '02',
    title: 'Parsed locally in your browser',
    description:
      'Our self-written mathematical parser follows standard PEMDAS/BODMAS precedence rules and solves equations symbolically—with zero server uploads or waiting.',
  },
  {
    step: '03',
    title: 'Study every step and graph',
    description:
      'Review the prominent answer, simplified form, discriminant and roots for quadratics, substitution check, and coordinate graph so you understand how the result is reached.',
  },
];

const FEATURES = [
  {
    title: 'Safe expression parser',
    description:
      'Handles +, −, ×, ÷, exponents, nested brackets, implicit multiplication (like 2x or 3(4+5)), decimals, pi, e, and factorials.',
  },
  {
    title: 'Linear & quadratic equations',
    description:
      'Automatically rearranges equations into standard form, computes the discriminant Δ = b² − 4ac, displays both roots, and plots intercepts.',
  },
  {
    title: 'Trigonometry & logarithms',
    description:
      'Built-in sin, cos, tan with a live Degrees/Radians switch, plus sqrt, abs, base-10 log, and natural logarithm ln.',
  },
  {
    title: 'Private local history',
    description:
      'Recent calculations stay inside your own browser via localStorage so you can reload earlier homework problems in one click.',
  },
];

export function HomePage({ prefillExpr, onPrefillConsumed, focusTrigger }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Math Solver — Solve Maths Problems Online Free',
        url: canonicalUrl('/'),
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        description:
          'Free browser-based math solver with step-by-step working for arithmetic, percentages, trigonometry, linear equations, and quadratic equations.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL + '/',
          },
        ],
      },
    ],
    []
  );

  const featuredGuides = ALL_ARTICLES.slice(0, 4);

  return (
    <>
      <SeoHead
        title="Math Solver — Solve Maths Problems Online Free"
        description="Solve arithmetic, percentages, trigonometry, linear equations, and quadratic equations online free with clear step-by-step working. Private, fast, no sign-up."
        path="/"
        jsonLd={jsonLd}
      />

      {/* Hero + Solver Tool Above the Fold */}
      <section className="solver-grid-bg border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-10 lg:px-8">
          <div className="max-w-3xl mb-7">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] leading-[1.15]">
              Solve maths problems online free, step by step
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              Evaluate arithmetic expressions, percentages, trigonometry, linear equations, and
              quadratic equations privately in your browser—complete with working, discriminant,
              roots, and graph.
            </p>
          </div>

          <MathSolverTool
            initialExpression={prefillExpr}
            onInitialConsumed={onPrefillConsumed}
            focusTrigger={focusTrigger}
          />
        </div>
      </section>

      {/* AdSense-prep placeholder */}
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <AdPlaceholder variant="leaderboard" />
      </div>

      {/* How It Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <h2 id="how-it-works-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            How it works
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Designed to show the reasoning behind the result rather than just printing a number.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <span className="font-math text-sm font-semibold text-sky-700">{item.step}</span>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section
        aria-labelledby="features-heading"
        className="border-y border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <h2 id="features-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Built for everyday homework and revision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                No sign-ups, no paywalls, and no data sent off your device. Everything loads fast on
                desktop and mobile screens alike.
              </p>
            </div>

            <div className="lg:col-span-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <div key={feature.title} className="border-t border-slate-200 pt-5">
                  <h3 className="text-base font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Guides / Tools */}
      <section
        aria-labelledby="related-guides-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="related-guides-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Step-by-step maths guides
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Free tutorials with worked examples to strengthen the methods behind the solver.
            </p>
          </div>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/blog');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0"
          >
            <span>View all 10 guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredGuides.map((article) => (
            <a
              key={article.slug}
              href={`/blog/${article.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(`/blog/${article.slug}`);
              }}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-sky-300"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-2.5 text-base font-semibold leading-snug text-slate-900 group-hover:text-sky-700 transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                <span>Read guide</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Answers about privacy, supported maths topics, and mobile usage.
            </p>
          </div>

          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {HOME_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
                  >
                    <span className="text-base font-semibold text-slate-900">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recommended Section with Affiliate Disclosure */}
      <RecommendedSection />
    </>
  );
}
