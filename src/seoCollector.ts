import { createContext } from 'react';

export interface PageMeta { title?: string; description?: string }

// Only provided while prerendering
export const SeoCollector = createContext<PageMeta | null>(null);
