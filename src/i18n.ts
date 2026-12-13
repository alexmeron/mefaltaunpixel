import type { Language } from './context/LanguageContext';

// The URL decides the language: Spanish lives under /es, English at the root.
export const getLanguage = (pathname: string): Language => (/^\/es(\/|$)/.test(pathname) ? 'es' : 'en');

export const stripLanguage = (pathname: string) => pathname.replace(/^\/es(?=\/|$)/, '') || '/';

export const localizePath = (path: string, language: Language) => {
  const bare = stripLanguage(path);
  if (language === 'en') return bare;
  return bare === '/' ? '/es' : `/es${bare}`;
};
