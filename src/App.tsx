import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { navigateTo, usePathname } from './lib/router';

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const pathname = usePathname(initialPath);
  const [prefillExpr, setPrefillExpr] = useState<string | undefined>(undefined);
  const [focusTrigger, setFocusTrigger] = useState(0);

  const handleFocusSolver = useCallback(() => {
    setFocusTrigger((prev) => prev + 1);
  }, []);

  const handleTryExpression = useCallback((expr: string) => {
    setPrefillExpr(expr);
    navigateTo('/');
  }, []);

  const handlePrefillConsumed = useCallback(() => {
    setPrefillExpr(undefined);
  }, []);

  const renderPage = () => {
    if (pathname === '/') {
      return (
        <HomePage
          prefillExpr={prefillExpr}
          onPrefillConsumed={handlePrefillConsumed}
          focusTrigger={focusTrigger}
        />
      );
    }

    if (pathname === '/blog') {
      return <BlogIndexPage />;
    }

    if (pathname.startsWith('/blog/')) {
      const slug = pathname.slice('/blog/'.length);
      return <BlogPostPage slug={slug} onTryExpression={handleTryExpression} />;
    }

    if (pathname === '/about') {
      return <AboutPage />;
    }

    if (pathname === '/contact') {
      return <ContactPage />;
    }

    if (pathname === '/privacy') {
      return <PrivacyPage />;
    }

    // Friendly 404 fallback
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="font-math text-sm font-semibold text-sky-700">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Page not found</h1>
        <p className="mt-3 text-base text-slate-600">
          The page you requested does not exist. Head back to the free Math Solver or browse our
          maths guides.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="inline-flex h-11 items-center rounded-lg bg-sky-600 px-5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Go to Math Solver
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/blog');
            }}
            className="inline-flex h-11 items-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Browse Blog
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header currentPath={pathname} onFocusSolver={handleFocusSolver} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer />
      <CookieBanner />
    </div>
  );
}
