import { useEffect, useState } from 'react';
import { navigateTo } from '../lib/router';

const CONSENT_KEY = 'mathsolver_cookie_consent';

type ConsentValue = 'accepted' | 'rejected';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved !== 'accepted' && saved !== 'rejected') {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (value: ConsentValue) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/98 px-4 py-3 shadow-sm backdrop-blur-sm sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
          We use local browser storage for your recent solve history and cookie preference. No
          personal data is sent to a server. Read our{' '}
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
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="inline-flex h-9 items-center justify-center rounded-lg bg-sky-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
