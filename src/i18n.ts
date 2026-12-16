import type { Language } from './context/LanguageContext';

// English only. Old /es URLs are redirected to their English page (see App.tsx).
export const getLanguage = (): Language => 'en';

export const stripLanguage = (pathname: string) => pathname.replace(/^\/es(?=\/|$)/, '') || '/';

export const localizePath = (path: string) => stripLanguage(path);
