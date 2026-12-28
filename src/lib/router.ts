import { useEffect, useState, useCallback } from 'react';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function navigateTo(to: string, options?: { replace?: boolean; hash?: string }): void {
  if (typeof window === 'undefined') return;
  const targetPath = normalizePath(to);
  const fullUrl = options?.hash ? `${targetPath}#${options.hash.replace(/^#/, '')}` : targetPath;
  const currentPath = normalizePath(window.location.pathname);

  if (options?.replace) {
    window.history.replaceState({}, '', fullUrl);
  } else if (fullUrl !== `${currentPath}${window.location.hash}`) {
    window.history.pushState({}, '', fullUrl);
  }

  window.dispatchEvent(new PopStateEvent('popstate'));

  if (options?.hash) {
    requestAnimationFrame(() => {
      const el = document.getElementById(options.hash!.replace(/^#/, ''));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  } else if (currentPath !== targetPath) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function usePathname(initialPath?: string): string {
  const [pathname, setPathname] = useState<string>(() =>
    initialPath !== undefined
      ? normalizePath(initialPath)
      : typeof window !== 'undefined'
        ? normalizePath(window.location.pathname)
        : '/'
  );

  useEffect(() => {
    const handlePop = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  return pathname;
}

export function useNavigate() {
  return useCallback((to: string, options?: { replace?: boolean; hash?: string }) => {
    navigateTo(to, options);
  }, []);
}
