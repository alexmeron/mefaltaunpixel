const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const DIST_DIR = path.join(__dirname, '../dist');
const SERVER_ENTRY = path.join(__dirname, '../dist-ssr/entry-server.js');

const PROJECTS = ['waykout', 'animal-rescue', 'gaztelugatxe-tracker', 'dribbble'];

// Magma components with the generic detail page (the Slider and the Switch have their own)
const MAGMA_COMPONENTS = ['button', 'input', 'tabs', 'tooltip', 'toast', 'table'];

// Route -> source module of its lazy page, to link that page's CSS
const ROUTES = [
  { path: '' },
  { path: 'about', module: 'src/pages/About.tsx' },
  { path: 'resources', module: 'src/pages/Resources.tsx' },
  { path: 'projects', module: 'src/pages/Projects.tsx' },
  { path: 'projects/magma', module: 'src/magma/MagmaPage.tsx' },
  { path: 'projects/magma/slider', module: 'src/magma/slider/SliderDetailPage.tsx' },
  { path: 'projects/magma/checkbox', module: 'src/magma/checkbox/CheckboxDetailPage.tsx' },
  { path: 'projects/magma/select', module: 'src/magma/select/SelectDetailPage.tsx' },
  { path: 'projects/magma/switch', module: 'src/magma/switch/SwitchDetailPage.tsx' },
  { path: 'projects/magma/input', module: 'src/magma/input/InputDetailPage.tsx' },
  { path: 'projects/magma/toast', module: 'src/magma/toast/ToastDetailPage.tsx' },
  { path: 'projects/magma/dialog', module: 'src/magma/dialog/DialogDetailPage.tsx' },
  { path: 'projects/magma/calendar', module: 'src/magma/calendar/CalendarDetailPage.tsx' },
  { path: 'projects/magma/progress', module: 'src/magma/progress/ProgressDetailPage.tsx' },
  { path: 'projects/magma/spinner', module: 'src/magma/spinner/SpinnerDetailPage.tsx' },
  { path: 'projects/magma/table', module: 'src/magma/datatable/DataTableDetailPage.tsx' },
  { path: 'projects/magma/stepper', module: 'src/magma/stepper/StepperDetailPage.tsx' },
  { path: 'projects/magma/button', module: 'src/magma/button/ButtonDetailPage.tsx' },
  { path: 'projects/magma/drawer', module: 'src/magma/drawer/DrawerDetailPage.tsx' },
  { path: 'projects/magma/tabs', module: 'src/magma/tabs/TabsDetailPage.tsx' },
  { path: 'projects/magma/tooltip', module: 'src/magma/tooltip/TooltipDetailPage.tsx' },
  { path: 'projects/magma/animated-icons', module: 'src/magma/animated-icons/AnimatedIconsDetailPage.tsx' },
  { path: 'projects/magma/file-upload', module: 'src/magma/file-upload/FileUploadDetailPage.tsx' },
  { path: 'projects/magma/rating', module: 'src/magma/rating/RatingDetailPage.tsx' },
  { path: 'projects/magma/command-palette', module: 'src/magma/command-palette/CommandPaletteDetailPage.tsx' },
  { path: 'projects/magma/pagination', module: 'src/magma/pagination/PaginationDetailPage.tsx' },
  { path: 'projects/magma/avatar', module: 'src/magma/avatar/AvatarDetailPage.tsx' },
  { path: 'projects/magma/activity', module: 'src/magma/activity/ActivityDetailPage.tsx' },
  ...MAGMA_COMPONENTS.map(id => ({ path: `projects/magma/${id}`, module: 'src/magma/detail/ComponentDetailPage.tsx' })),
  ...PROJECTS.map(id => ({ path: `project/${id}`, module: 'src/pages/ProjectDetail.tsx' })),
];

// Known legacy URLs -> their current page
const LEGACY = {
  soul: '',
  articles: '',
  'articles/design-systems-scale': '',
  'articles/figma-variables-workflow': '',
  'articles/product-design-future': '',
};
const REDIRECTS = {
  ...LEGACY,
  en: '',
  ...Object.fromEntries(ROUTES.filter(r => r.path).map(r => [`en/${r.path}`, r.path])),
  ...Object.fromEntries(Object.entries(LEGACY).flatMap(([from, to]) => [[`en/${from}`, to], [`es/${from}`, `es/${to}`]])),
};

function writePage(routePath, html) {
  const dir = path.join(DIST_DIR, routePath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

const escapeAttr = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function cssFor(manifest, key, seen = new Set()) {
  const chunk = manifest[key];
  if (!chunk || seen.has(key)) return [];
  seen.add(key);
  return [...(chunk.imports || []).flatMap(k => cssFor(manifest, k, seen)), ...(chunk.css || [])];
}

function setMeta(html, attribute, value) {
  const pattern = new RegExp(`(<meta ${attribute} content=")[^"]*(")`);
  if (!pattern.test(html)) throw new Error(`Missing <meta ${attribute}> in index.html`);
  return html.replace(pattern, (_, start, end) => start + escapeAttr(value) + end);
}

async function prerender() {
  console.log('Starting static pre-rendering...');
  const { render, urlFor, buildSchema } = await import(pathToFileURL(SERVER_ENTRY).href);
  const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(DIST_DIR, '.vite/manifest.json'), 'utf8'));

  // GitHub Pages serves 404.html for any URL without a file. It boots the app,
  // and React Router redirects unknown routes.
  fs.writeFileSync(
    path.join(DIST_DIR, '404.html'),
    template
      .replace('<!-- SEO_LINKS -->', '')
      .replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex" />'),
    'utf8'
  );

  for (const route of ROUTES) {
    for (const lang of ['en', 'es']) {
      const pathname = `${lang === 'es' ? '/es' : ''}/${route.path}`.replace(/(.)\/$/, '$1');
      const { html: markup, meta } = await render(pathname);
      if (!meta.title || !meta.description) throw new Error(`No SEO metadata for ${pathname}`);

      const canonical = urlFor(pathname, lang);
      const seoLinks = [
        `<link rel="canonical" href="${canonical}" />`,
        `<link rel="alternate" hreflang="en" href="${urlFor(pathname, 'en')}" />`,
        `<link rel="alternate" hreflang="es" href="${urlFor(pathname, 'es')}" />`,
        `<link rel="alternate" hreflang="x-default" href="${urlFor(pathname, 'en')}" />`,
        ...[...new Set(route.module ? cssFor(manifest, route.module) : [])]
          .filter(file => !template.includes(file))
          .map(file => `<link rel="stylesheet" crossorigin href="/${file}">`),
        // Entrance animations start hidden; without JavaScript they must be visible
        '<noscript><style>#root [style*="opacity:0"]{opacity:1!important;transform:none!important}</style></noscript>',
      ].join('\n    ');

      let html = template
        .replace(/<html lang=".*?">/, `<html lang="${lang}">`)
        .replace(/<title>.*?<\/title>/, () => `<title>${escapeAttr(meta.title)}</title>`)
        .replace(
          /(<script type="application\/ld\+json" id="schema-person">)[\s\S]*?(<\/script>)/,
          (_, start, end) => start + JSON.stringify(buildSchema(meta.description)).replace(/</g, '\\u003c') + end
        );
      html = setMeta(html, 'name="description"', meta.description);
      for (const prefix of ['property="og:', 'property="twitter:']) {
        html = setMeta(html, `${prefix}title"`, meta.title);
        html = setMeta(html, `${prefix}description"`, meta.description);
        html = setMeta(html, `${prefix}url"`, canonical);
      }
      html = setMeta(html, 'property="og:locale"', lang === 'es' ? 'es_ES' : 'en_US');
      html = setMeta(html, 'property="og:locale:alternate"', lang === 'es' ? 'en_US' : 'es_ES');
      // Stylesheets go after the main one to keep the cascade order of the client
      html = html.replace('<!-- SEO_LINKS -->', '').replace('</head>', () => `  ${seoLinks}\n  </head>`);
      html = html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);

      writePage(pathname.slice(1), html);
      console.log(`Pre-rendered: ${canonical}`);
    }
  }

  // Instant redirects for legacy URLs: search engines treat them as permanent
  for (const [from, to] of Object.entries(REDIRECTS)) {
    const lang = to.startsWith('es/') ? 'es' : 'en';
    const target = urlFor(`/${to}`, lang);
    const local = new URL(target).pathname;
    writePage(from, `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<title>Álex Salmerón</title>
<link rel="canonical" href="${target}">
<script>location.replace(${JSON.stringify(local)} + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${local}">
</head>
<body><a href="${local}">${target}</a></body>
</html>
`);
  }
  console.log(`Legacy redirects: ${Object.keys(REDIRECTS).length}`);

  generateSitemap(urlFor);
  fs.rmSync(path.join(DIST_DIR, '.vite'), { recursive: true });
  fs.rmSync(path.dirname(SERVER_ENTRY), { recursive: true });
  console.log('Pre-rendering finished successfully!');
}

function generateSitemap(urlFor) {
  console.log('Generating sitemap.xml...');
  const pages = [
    { path: '', priority: '1.0', changefreq: 'weekly' },
    { path: 'projects', priority: '0.9', changefreq: 'weekly' },
    { path: 'projects/magma', priority: '0.8', changefreq: 'monthly' },
    { path: 'projects/magma/slider', priority: '0.7', changefreq: 'monthly' },
    { path: 'projects/magma/switch', priority: '0.7', changefreq: 'monthly' },
    { path: 'projects/magma/tabs', priority: '0.7', changefreq: 'monthly' },
    { path: 'projects/magma/animated-icons', priority: '0.6', changefreq: 'monthly' },
    { path: 'projects/magma/file-upload', priority: '0.6', changefreq: 'monthly' },
    { path: 'projects/magma/rating', priority: '0.6', changefreq: 'monthly' },
    { path: 'projects/magma/command-palette', priority: '0.6', changefreq: 'monthly' },
    { path: 'projects/magma/pagination', priority: '0.6', changefreq: 'monthly' },
    { path: 'projects/magma/avatar', priority: '0.6', changefreq: 'monthly' },
    { path: 'projects/magma/activity', priority: '0.6', changefreq: 'monthly' },
    ...MAGMA_COMPONENTS.map(id => ({ path: `projects/magma/${id}`, priority: '0.6', changefreq: 'monthly' })),
    { path: 'about', priority: '0.8', changefreq: 'weekly' },
    { path: 'resources', priority: '0.8', changefreq: 'weekly' },
    { path: 'project/waykout', priority: '0.8', changefreq: 'monthly' },
    { path: 'project/animal-rescue', priority: '0.8', changefreq: 'monthly' },
    { path: 'project/gaztelugatxe-tracker', priority: '0.8', changefreq: 'monthly' },
    { path: 'project/dribbble', priority: '0.8', changefreq: 'monthly' }
  ];

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  pages.flatMap(page => ['en', 'es'].map(lang => ({ ...page, lang }))).forEach(page => {
    xml += '  <url>\n';
    xml += `    <loc>${urlFor(`/${page.path}`, page.lang)}</loc>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += '  </url>\n';
  });

  xml += '</urlset>';

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), xml, 'utf8');
  const publicSitemap = path.join(__dirname, '../public/sitemap.xml');
  fs.writeFileSync(publicSitemap, xml, 'utf8');
  console.log('Sitemap.xml written successfully to dist/ and public/');
}

prerender().catch(error => {
  console.error(error);
  process.exit(1);
});
