import React, { useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { buildSchema, urlFor } from '../seo';
import { SeoCollector } from '../seoCollector';

interface SEOProps {
  title: string;
  description: string;
}

export const SEO: React.FC<SEOProps> = ({ title, description }) => {
  const location = useLocation();
  const { language } = useLanguage();
  const canonicalUrl = urlFor(location.pathname);
  const englishUrl = urlFor(location.pathname);

  // Effects do not run when prerendering, so hand the values over during render
  const collected = useContext(SeoCollector);
  if (collected) Object.assign(collected, { title, description });

  useEffect(() => {
    // Update Document Title
    document.title = title;

    // Helper to update or create meta tags
    const updateMeta = (selector: string, attr: string, value: string) => {
      let element = document.querySelector(selector);
      if (element) {
        element.setAttribute(attr, value);
      } else {
        const [tagName, attrName, attrValue] = selector.split(/[\[=\]]/);
        element = document.createElement(tagName);
        element.setAttribute(attrName, attrValue.replace(/"/g, ''));
        element.setAttribute(attr, value);
        document.head.appendChild(element);
      }
    };

    const updateLink = (rel: string, href: string) => {
      let selector = `link[rel="${rel}"]`;
      let element = document.querySelector(selector);
      if (element) {
        element.setAttribute('href', href);
      } else {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        element.setAttribute('href', href);
        document.head.appendChild(element);
      }
    };

    // Meta Description
    updateMeta('meta[name="description"]', 'content', description);

    // Open Graph
    updateMeta('meta[property="og:title"]', 'content', title);
    updateMeta('meta[property="og:description"]', 'content', description);
    updateMeta('meta[property="og:type"]', 'content', 'website');
    updateMeta('meta[property="og:url"]', 'content', canonicalUrl);
    updateMeta('meta[property="og:locale"]', 'content', 'en_US');

    // Twitter Card
    updateMeta('meta[property="twitter:title"]', 'content', title);
    updateMeta('meta[property="twitter:description"]', 'content', description);
    updateMeta('meta[property="twitter:url"]', 'content', canonicalUrl);

    // Canonical
    updateLink('canonical', canonicalUrl);

    // Alternate language versions
    [['en', englishUrl], ['x-default', englishUrl]].forEach(([hreflang, href]) => {
      let element = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', 'alternate');
        element.setAttribute('hreflang', hreflang);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    });
  }, [title, description, canonicalUrl, englishUrl, language]);

  useEffect(() => {
    // Schema.org Person JSON-LD
    const schemaId = 'schema-person';
    let schemaScript = document.getElementById(schemaId);
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.setAttribute('type', 'application/ld+json');
      schemaScript.id = schemaId;
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(buildSchema(description));
  }, [description]);

  return null;
};
