import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { companyRoutes } from '../src/data/company.mjs';
import { productRoutes } from '../src/data/product.mjs';
import { downloadRoutes } from '../src/data/downloads.mjs';
import { docsRoutes } from '../src/data/docs.mjs';
import { developerRoutes } from '../src/data/developers.mjs';
import { communityRoutes } from '../src/data/community.mjs';
import { supportRoutes } from '../src/data/support.mjs';
import { policyRoutes } from '../src/data/policies.mjs';
import { businessRoutes } from '../src/data/business.mjs';
import { legacyRoutes } from '../src/data/legacy.mjs';

import { renderPage } from '../src/templates/layout.mjs';
import { renderDocsMain } from '../src/templates/docs-layout.mjs';
import { escapeHtml } from '../src/templates/page-blocks.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE_URL = 'https://syntax.webguruji.online';
const TODAY = new Date().toISOString().slice(0, 10);

const primaryRoutes = [
  ...companyRoutes,
  ...productRoutes,
  ...downloadRoutes,
  ...docsRoutes,
  ...developerRoutes,
  ...communityRoutes,
  ...supportRoutes,
  ...policyRoutes,
  ...businessRoutes
];

function stripHtml(html = '') {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function buildHtmlSitemapBody(routes) {
  const groups = new Map();
  for (const r of routes) {
    if (!groups.has(r.category)) groups.set(r.category, []);
    groups.get(r.category).push(r);
  }
  const sections = Array.from(groups.entries()).map(([cat, list]) => `
    <div class="card" style="padding:22px;">
      <h2 style="margin-top:0;font-size:1.15rem;">${escapeHtml(cat)} (${list.length})</h2>
      <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
        ${list.map((r) => `<li><a href="${r.url}">${escapeHtml(r.h1 || r.title)}</a> <code style="font-size:0.78rem;">${escapeHtml(r.url)}</code></li>`).join('')}
      </ul>
    </div>
  `).join('');

  return `<div class="grid grid-2">${sections}</div>`;
}

// 1. Populate dynamic /sitemap/ and /docs/ layouts
const sitemapRoute = primaryRoutes.find((r) => r.isSitemapPage);
if (sitemapRoute) {
  sitemapRoute.bodyHtml = buildHtmlSitemapBody(primaryRoutes);
}

for (const doc of docsRoutes) {
  doc.customMain = renderDocsMain(doc, docsRoutes);
}

const allRoutesToWrite = [...primaryRoutes, ...legacyRoutes];

// 2. Write every route to <root>/<route>/index.html
let written = 0;
for (const route of allRoutesToWrite) {
  const relDir = route.url === '/' ? '' : route.url.replace(/^\/|\/$/g, '');
  const outDir = path.join(ROOT, relDir);
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, 'index.html');
  fs.writeFileSync(outFile, renderPage(route), 'utf8');
  written++;
}

// 3. Write search-index.json (for all 96 primary routes)
const searchIndex = primaryRoutes.map((r) => ({
  url: r.url,
  title: r.h1 || r.title,
  description: r.description,
  category: r.category,
  keywords: r.keywords || '',
  excerpt: stripHtml(r.bodyHtml || r.customMain || '').slice(0, 280)
}));
fs.writeFileSync(
  path.join(ROOT, 'assets/js/search-index.json'),
  JSON.stringify(searchIndex, null, 2),
  'utf8'
);

// 4. Write sitemap.xml (all 96 primary routes)
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${primaryRoutes.map((r) => `  <url>
    <loc>${SITE_URL}${r.url}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.url === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${r.url === '/' ? '1.0' : r.url.split('/').filter(Boolean).length === 1 ? '0.8' : '0.7'}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

// 5. Ensure robots.txt is clean
const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');

console.log(`Built ${written} HTML pages (${primaryRoutes.length} primary + ${legacyRoutes.length} legacy), search-index.json, sitemap.xml, and robots.txt.`);
