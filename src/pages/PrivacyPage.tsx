import { useMemo } from 'react';
import { SeoHead } from '../components/SeoHead';
import { navigateTo } from '../lib/router';
import { CONTACT_EMAIL, SITE_URL, canonicalUrl } from '../lib/site';

export function PrivacyPage() {
  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy Policy — Math Solver',
        url: canonicalUrl('/privacy'),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: canonicalUrl('/privacy') },
        ],
      },
    ],
    []
  );

  return (
    <>
      <SeoHead
        title="Privacy Policy — Math Solver"
        description="Read how Math Solver handles localStorage history, cookies, consent preferences, and future advertising/analytics placeholders."
        path="/privacy"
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
              Privacy Policy
            </li>
          </ol>
        </nav>

        <header className="mt-5 border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: March 2026</p>
        </header>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">1. Browser-only calculations</h2>
            <p className="mt-2.5">
              Math Solver operates entirely in your browser at{' '}
              <span className="font-mono text-sm text-slate-900">{SITE_URL}</span>. There is no user
              account system, no backend database, and no server-side processing of the expressions
              or equations you type.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">2. Local history (localStorage)</h2>
            <p className="mt-2.5">
              To make it convenient to revisit recent calculations, Math Solver saves up to 15 of
              your most recent solved problems inside your own browser&apos;s{' '}
              <span className="font-mono text-sm text-slate-900">localStorage</span> under the key{' '}
              <span className="font-mono text-sm text-slate-900">mathsolver_history_v1</span>. This
              data never leaves your device. You can delete it at any moment by clicking{' '}
              <strong>Clear</strong> in the Recent solves panel or clearing your browser site data.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">3. Cookies and consent preference</h2>
            <p className="mt-2.5">
              When you click <strong>Accept</strong> or <strong>Reject</strong> on our cookie banner,
              your preference is remembered locally in{' '}
              <span className="font-mono text-sm text-slate-900">localStorage</span> under{' '}
              <span className="font-mono text-sm text-slate-900">mathsolver_cookie_consent</span>.
              Choosing Reject does not block or limit access to the math solver or any guide.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              4. Advertising and analytics placeholders
            </h2>
            <p className="mt-2.5">
              This site currently displays clearly labelled empty dashed boxes marked
              &ldquo;Advertisement&rdquo; to reserve layout space for future advertising partners
              such as Google AdSense. No live ad scripts, publisher IDs, third-party ad cookies, or
              behavioural analytics trackers are currently active on this site.
            </p>
            <p className="mt-3">
              If advertising or privacy-respecting analytics are enabled in the future, this Privacy
              Policy will be updated before activation to explain what cookies or identifiers are
              used, how third-party vendors (including Google) may serve ads based on prior visits,
              and how you can manage or withdraw consent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">5. Recommended / affiliate links</h2>
            <p className="mt-2.5">
              Our Recommended section includes placeholder study-supply links accompanied by an
              affiliate disclosure notice. Those links are marked{' '}
              <span className="font-mono text-sm text-slate-900">rel=&quot;nofollow sponsored&quot;</span>{' '}
              and currently point to inert placeholders rather than external merchants.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">6. Contacting us</h2>
            <p className="mt-2.5">
              If you have any questions about this Privacy Policy, you may contact us at{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-800"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
