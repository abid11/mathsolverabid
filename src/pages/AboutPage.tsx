import { useMemo } from 'react';
import { SeoHead } from '../components/SeoHead';
import { navigateTo } from '../lib/router';
import { SITE_URL, canonicalUrl } from '../lib/site';

export function AboutPage() {
  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Math Solver',
        url: canonicalUrl('/about'),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: canonicalUrl('/about') },
        ],
      },
    ],
    []
  );

  return (
    <>
      <SeoHead
        title="About Us — Math Solver"
        description="Learn how Math Solver works privately in your browser with a self-written expression parser, clear step-by-step working, and free educational guides."
        path="/about"
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <ol className="flex items-center gap-2">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/');
                }}
                className="hover:text-slate-900"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-slate-800 font-medium">
              About
            </li>
          </ol>
        </nav>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          About Math Solver
        </h1>

        <div className="mt-6 space-y-6 text-base leading-relaxed text-slate-700">
          <p>
            Math Solver is a free, lightweight educational tool built to help students, parents,
            and self-learners check arithmetic expressions, linear equations, and quadratic
            equations without accounts, paywalls, or distracting clutter.
          </p>

          <section className="border-t border-slate-200 pt-6">
            <h2 className="text-xl font-bold text-slate-900">How the solver is engineered</h2>
            <p className="mt-2.5">
              Every calculation runs directly inside your web browser using a custom, safe
              recursive-descent parser and symbolic degree-2 polynomial engine written from scratch.
              We never execute raw user input with dynamic evaluation, and your equations are never
              uploaded to an external server or API.
            </p>
          </section>

          <section className="border-t border-slate-200 pt-6">
            <h2 className="text-xl font-bold text-slate-900">Clarity over just final answers</h2>
            <p className="mt-2.5">
              Simply displaying a number does not help anyone learn. Alongside the final answer,
              Math Solver shows the simplified expression, ordered evaluation or algebraic steps,
              the discriminant and root classification for quadratic equations, automatic substitution
              checks, and a clean coordinate graph.
            </p>
            <p className="mt-3">
              Our companion{' '}
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/blog');
                }}
                className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-800"
              >
                maths guides blog
              </a>{' '}
              expands on core topics with plain-language explanations and worked examples.
            </p>
          </section>

          <section className="border-t border-slate-200 pt-6">
            <h2 className="text-xl font-bold text-slate-900">Transparency on privacy &amp; funding</h2>
            <p className="mt-2.5">
              To keep the solver free to access, this site includes clearly marked placeholder boxes
              for future advertising and disclosed study-supply recommendations. No tracking scripts
              or live ad code are loaded right now, and your recent calculation history stays
              strictly in your own browser. Read the full details on our{' '}
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/privacy');
                }}
                className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-800"
              >
                Privacy Policy
              </a>
              .
            </p>
          </section>

          <div className="pt-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="inline-flex h-11 items-center rounded-lg bg-sky-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
            >
              Start solving problems
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
