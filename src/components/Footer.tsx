import { navigateTo } from '../lib/router';
import { SITE_URL } from '../lib/site';

export function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="text-lg font-bold tracking-tight text-slate-900 hover:text-sky-700 transition-colors"
            >
              Math Solver
            </a>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              Solve arithmetic, percentages, trigonometry, linear equations, and quadratic equations
              online free with clear step-by-step working. Everything runs privately inside your
              browser with no account required.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Canonical domain:{' '}
              <a
                href={SITE_URL}
                className="font-mono text-slate-600 underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
              >
                {SITE_URL}
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">Pages</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-slate-900 transition-colors">
                  Home / Solver
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => handleNav(e, '/blog')} className="hover:text-slate-900 transition-colors">
                  Maths Blog &amp; Guides
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleNav(e, '/about')} className="hover:text-slate-900 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="hover:text-slate-900 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="/privacy" onClick={(e) => handleNav(e, '/privacy')} className="hover:text-slate-900 transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">Popular Guides</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  href="/blog/how-to-solve-linear-equations-step-by-step"
                  onClick={(e) => handleNav(e, '/blog/how-to-solve-linear-equations-step-by-step')}
                  className="hover:text-slate-900 transition-colors"
                >
                  Linear Equations Guide
                </a>
              </li>
              <li>
                <a
                  href="/blog/quadratic-formula-explained-with-examples"
                  onClick={(e) => handleNav(e, '/blog/quadratic-formula-explained-with-examples')}
                  className="hover:text-slate-900 transition-colors"
                >
                  Quadratic Formula Explained
                </a>
              </li>
              <li>
                <a
                  href="/blog/order-of-operations-pemdas-guide"
                  onClick={(e) => handleNav(e, '/blog/order-of-operations-pemdas-guide')}
                  className="hover:text-slate-900 transition-colors"
                >
                  PEMDAS &amp; BODMAS Guide
                </a>
              </li>
              <li>
                <a
                  href="/blog/trigonometry-basics-sin-cos-tan"
                  onClick={(e) => handleNav(e, '/blog/trigonometry-basics-sin-cos-tan')}
                  className="hover:text-slate-900 transition-colors"
                >
                  Trigonometry Basics
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Math Solver. Free educational maths tool.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/sitemap.xml" className="hover:text-slate-900 transition-colors">
              Sitemap
            </a>
            <a href="/robots.txt" className="hover:text-slate-900 transition-colors">
              Robots
            </a>
            <a href="/privacy" onClick={(e) => handleNav(e, '/privacy')} className="hover:text-slate-900 transition-colors">
              Privacy &amp; Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
