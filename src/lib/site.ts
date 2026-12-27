export const SITE_URL = 'https://mathsolverabid.vercel.app';
export const SITE_NAME = 'Math Solver';
export const SITE_TITLE_DEFAULT = 'Math Solver — Solve Maths Problems Online Free';
export const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';

export function canonicalUrl(path: string): string {
  const clean = path === '/' ? '/' : path.startsWith('/') ? path.replace(/\/+$/, '') : `/${path.replace(/\/+$/, '')}`;
  return `${SITE_URL}${clean}`;
}
