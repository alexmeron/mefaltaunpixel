import type { Language } from './context/LanguageContext';
import { localizePath } from './i18n';

export const BASE_URL = 'https://mefaltaunpixel.es';

// GitHub Pages serves every route as a directory, so canonical URLs end in "/"
export const urlFor = (pathname: string, language: Language) =>
  `${BASE_URL}${localizePath(pathname, language).replace(/\/?$/, '/')}`;

export const buildSchema = (description: string) => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://mefaltaunpixel.es/#website",
          "url": "https://mefaltaunpixel.es",
          "name": "Álex Salmerón",
          "alternateName": ["Alex Salmeron", "mefaltaunpixel", "mefaltaunpixel.es"],
          "publisher": {
            "@id": "https://mefaltaunpixel.es/#person"
          },
          "inLanguage": ["es", "en"]
        },
        {
          "@type": "Person",
          "@id": "https://mefaltaunpixel.es/#person",
          "name": "Álex Salmerón",
          "alternateName": "Alex Salmeron",
          "url": "https://mefaltaunpixel.es",
          "jobTitle": "Senior Product Designer",
          "description": description,
          "image": "https://mefaltaunpixel.es/og-image.png",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Murcia",
            "addressRegion": "Murcia",
            "addressCountry": "ES"
          },
          "knowsAbout": [
            "Product Design",
            "Design Systems",
            "DesignOps",
            "Visual Design",
            "UX Research",
            "Figma",
            "UI Design",
            "Prototyping",
            "Component Libraries",
            "Design Tokens"
          ],
          "hasOccupation": {
            "@type": "Occupation",
            "name": "Senior Product Designer",
            "occupationLocation": {
              "@type": "City",
              "name": "Murcia"
            },
            "skills": "Product Design, Design Systems, DesignOps, Figma, Visual Design, UX Research"
          },
          "worksFor": {
            "@type": "Organization",
            "name": "Cella Medical Solutions"
          },
          "sameAs": [
            "https://www.linkedin.com/in/alexsalmeron/",
            "https://dribbble.com/mefaltaunpixel",
            "https://www.figma.com/@mefaltaunpixel",
            "https://x.com/mefaltaunpixel"
          ]
        }
      ]
    });
