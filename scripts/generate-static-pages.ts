import fs from 'node:fs';
import path from 'node:path';
import { projects } from '../src/data/projects';
import { siteConfig } from '../src/data/siteConfig';
import { normalizeBasePath, routeToLogicalPath, type AppRoute } from '../src/utils/routing';
import { buildProductionUrl, getSeoForRoute } from '../src/utils/seo';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error(`Expected built HTML template at ${templatePath}. Run vite build first.`);
}

const templateHtml = fs.readFileSync(templatePath, 'utf-8');
const basePath = normalizeBasePath(process.env.VITE_BASE_PATH || '/');
const rawOrigin = (process.env.SITE_URL || siteConfig.productionUrl).replace(/\/+$/, '');
const productionBaseUrl =
  basePath === '/' || rawOrigin.endsWith(basePath.slice(0, -1))
    ? rawOrigin
    : `${rawOrigin}${basePath.slice(0, -1)}`;

const routes: AppRoute[] = [
  { kind: 'home', locale: 'fa' },
  { kind: 'home', locale: 'en' },
  { kind: 'cv', locale: 'fa' },
  { kind: 'cv', locale: 'en' },
  ...projects.flatMap((project): AppRoute[] => [
    { kind: 'project', locale: 'fa', slug: project.slug },
    { kind: 'project', locale: 'en', slug: project.slug },
  ]),
];

function escapeAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function renderStaticHtmlForRoute(baseHtml: string, route: AppRoute): string {
  const seo = getSeoForRoute(route, productionBaseUrl, projects);
  const seoHeadTags = `
    <link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />
    <link rel="alternate" hreflang="fa-IR" href="${escapeAttr(seo.alternates.faIr)}" />
    <link rel="alternate" hreflang="en" href="${escapeAttr(seo.alternates.en)}" />
    <link rel="alternate" hreflang="x-default" href="${escapeAttr(seo.alternates.xDefault)}" />
    <meta property="og:url" content="${escapeAttr(seo.canonicalUrl)}" />
    <script type="application/ld+json" data-portfolio-jsonld="true">${JSON.stringify(seo.jsonLd)}</script>
  `;

  let html = baseHtml
    .replace(/<html\b[^>]*>/i, `<html lang="${seo.lang}" dir="${seo.dir}">`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(seo.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    )
    .replace(
      /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:locale" content="${seo.ogLocale}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    )
    .replace('</head>', `${seoHeadTags}\n  </head>`);

  return html;
}

for (const route of routes) {
  const logicalPath = routeToLogicalPath(route);
  const relativeDir = logicalPath.replace(/^\/+/, '');
  const targetDir = path.join(distDir, relativeDir);
  fs.mkdirSync(targetDir, { recursive: true });
  const targetFile = path.join(targetDir, 'index.html');
  fs.writeFileSync(targetFile, renderStaticHtmlForRoute(templateHtml, route), 'utf-8');
}

// Create GitHub Pages SPA fallback 404.html
fs.writeFileSync(
  path.join(distDir, '404.html'),
  renderStaticHtmlForRoute(templateHtml, { kind: 'home', locale: 'fa' }),
  'utf-8',
);

// Generate sitemap.xml with hreflang alternates
const today = new Date().toISOString().split('T')[0];
const sitemapEntries = routes
  .map((route) => {
    const seo = getSeoForRoute(route, productionBaseUrl, projects);
    return `  <url>
    <loc>${escapeAttr(seo.canonicalUrl)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="fa-IR" href="${escapeAttr(seo.alternates.faIr)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${escapeAttr(seo.alternates.en)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeAttr(seo.alternates.xDefault)}" />
  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

// Generate robots.txt
const sitemapUrl = buildProductionUrl(productionBaseUrl, '/sitemap.xml');
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

// Ensure GitHub Pages serves files cleanly without Jekyll processing
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf-8');

console.log(`Generated ${routes.length} static localized routes, sitemap.xml, robots.txt, and .nojekyll in dist/.`);
