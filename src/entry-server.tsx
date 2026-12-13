import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { preloadPage } from './lazyPages';
import { SeoCollector, type PageMeta } from './seoCollector';

export { buildSchema, urlFor } from './seo';

export async function render(pathname: string) {
  await preloadPage(pathname);
  const meta: PageMeta = {};
  const html = renderToString(
    <SeoCollector.Provider value={meta}>
      <StaticRouter location={pathname}>
        <App />
      </StaticRouter>
    </SeoCollector.Provider>,
  );
  return { html, meta };
}
