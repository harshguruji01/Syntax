import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const MANDATORY_96_ROUTES = [
  '/', '/about/', '/about/mission/', '/about/team/', '/about/brand/', '/contact/', '/careers/', '/press/', '/press/media-kit/', '/accessibility/',
  '/browser/', '/features/', '/features/privacy/', '/features/security/', '/features/performance/', '/features/customization/', '/features/sync/', '/features/extensions/', '/compare/', '/system-requirements/',
  '/downloads/', '/downloads/windows/', '/downloads/macos/', '/downloads/linux/', '/downloads/android/', '/downloads/ios/', '/downloads/beta/', '/downloads/nightly/', '/downloads/older-versions/', '/downloads/checksums/', '/installation/',
  '/docs/', '/docs/getting-started/', '/docs/installation/', '/docs/first-run/', '/docs/interface/', '/docs/tabs-and-windows/', '/docs/bookmarks/', '/docs/download-manager/', '/docs/settings/', '/docs/profiles/', '/docs/sync/', '/docs/privacy/', '/docs/security/', '/docs/extensions/', '/docs/keyboard-shortcuts/', '/docs/accessibility/', '/docs/troubleshooting/', '/docs/faq/', '/docs/glossary/',
  '/developers/', '/developers/api/', '/developers/api/reference/', '/developers/extensions/', '/developers/tools/', '/developers/contribute/', '/open-source/', '/source-code/', '/release-notes/', '/changelog/',
  '/community/', '/community/guidelines/', '/community/discussions/', '/community/forum/', '/community/events/', '/community/showcase/', '/community/contributors/', '/community/translations/', '/community/feedback/', '/roadmap/',
  '/services/', '/services/status/', '/support/', '/support/help-center/', '/support/report-a-bug/', '/support/request-a-feature/', '/support/contact/', '/security/', '/security/report-vulnerability/',
  '/policies/', '/policies/privacy/', '/policies/terms/', '/policies/cookies/', '/policies/license/', '/policies/acceptable-use/', '/policies/disclaimer/', '/policies/dmca/', '/policies/data-retention/', '/policies/transparency/',
  '/partners/', '/advertise/', '/sponsorships/', '/affiliates/', '/newsletter/', '/sitemap/', '/search/'
];

let errors = 0;
const titles = new Set();
const canonicals = new Set();
const brokenLinks = [];

function resolveRouteFile(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return path.join(ROOT, 'index.html');
  const trimmed = clean.replace(/^\/|\/$/g, '');
  const asDir = path.join(ROOT, trimmed, 'index.html');
  if (fs.existsSync(asDir)) return asDir;
  const asFile = path.join(ROOT, trimmed);
  if (fs.existsSync(asFile)) return asFile;
  return null;
}

for (const route of MANDATORY_96_ROUTES) {
  const file = resolveRouteFile(route);
  if (!file || !fs.existsSync(file)) {
    console.error(`MISSING ROUTE FILE: ${route}`);
    errors++;
    continue;
  }

  const html = fs.readFileSync(file, 'utf8');
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/);

  if (!titleMatch) { console.error(`Missing <title>: ${route}`); errors++; }
  else {
    if (titles.has(titleMatch[1])) { console.error(`Duplicate <title> (${titleMatch[1]}): ${route}`); errors++; }
    titles.add(titleMatch[1]);
  }

  if (!descMatch) { console.error(`Missing meta description: ${route}`); errors++; }
  if (!canonMatch) { console.error(`Missing canonical: ${route}`); errors++; }
  else {
    if (canonicals.has(canonMatch[1])) { console.error(`Duplicate canonical: ${route}`); errors++; }
    canonicals.add(canonMatch[1]);
  }

  // Check all internal href="/..." and src="/..."
  const refRegex = /(?:href|src)="(\/[^"]*)"/g;
  let m;
  while ((m = refRegex.exec(html)) !== null) {
    const target = m[1];
    if (target === '/#main-content' || target.startsWith('/#')) continue;
    if (!resolveRouteFile(target)) {
      brokenLinks.push(`${route} -> ${target}`);
    }
  }
  if (html.includes('href="#"')) {
    console.error(`Found href="#" in ${route}`);
    errors++;
  }
}

// Check sitemap.xml
const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
for (const route of MANDATORY_96_ROUTES) {
  if (!sitemap.includes(`https://syntax.webguruji.online${route}</loc>`)) {
    console.error(`Missing from sitemap.xml: ${route}`);
    errors++;
  }
}

// Check search-index.json
const searchIndex = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/js/search-index.json'), 'utf8'));
if (searchIndex.length !== 96) {
  console.error(`Expected 96 entries in search-index.json, got ${searchIndex.length}`);
  errors++;
}

if (brokenLinks.length) {
  console.error(`Broken internal links (${brokenLinks.length}):`);
  brokenLinks.slice(0, 20).forEach((b) => console.error('  ', b));
  errors += brokenLinks.length;
}

if (errors > 0) {
  console.error(`VERIFICATION FAILED with ${errors} error(s).`);
  process.exit(1);
}

console.log(`VERIFICATION PASSED: All ${MANDATORY_96_ROUTES.length}/96 routes exist, unique titles & canonicals verified, 0 broken internal links, sitemap.xml & search-index.json complete.`);
