import { escapeHtml, relatedResources, tocBox } from './page-blocks.mjs';

const SITE_URL = 'https://syntax.webguruji.online';
const CURRENT_YEAR = new Date().getFullYear();

export function renderHeader() {
  return `
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <header class="site-header">
    <div class="container nav-inner">
      <a href="/" class="brand">
        <img src="/assets/img/logo.png" alt="Syntax Browser Logo" width="36" height="36" />
        <span>
          Syntax Browser
          <span class="brand-sub">by HarshGuruJi</span>
        </span>
      </a>

      <ul class="nav-links" id="navLinks">
        <li class="nav-item"><a href="/">Home</a></li>
        <li class="nav-item">
          <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">Product ▾</button>
          <div class="nav-dropdown" role="menu">
            <a href="/browser/"><strong>Syntax Browser</strong><span>Architecture &amp; Chromium core</span></a>
            <a href="/features/"><strong>All Features</strong><span>Privacy, speed &amp; syntax:// tools</span></a>
            <a href="/compare/"><strong>Compare Browsers</strong><span>Transparent feature comparison</span></a>
            <a href="/system-requirements/"><strong>System Requirements</strong><span>OS &amp; hardware targets</span></a>
          </div>
        </li>
        <li class="nav-item">
          <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">Downloads ▾</button>
          <div class="nav-dropdown" role="menu">
            <a href="/downloads/"><strong>Downloads Portal</strong><span>All platforms &amp; channels</span></a>
            <a href="/downloads/windows/"><strong>Windows</strong><span>x64 &amp; ARM64 upcoming builds</span></a>
            <a href="/downloads/macos/"><strong>macOS</strong><span>Apple Silicon &amp; Intel</span></a>
            <a href="/downloads/linux/"><strong>Linux</strong><span>.deb &amp; AppImage</span></a>
            <a href="/downloads/checksums/"><strong>Checksums &amp; Verify</strong><span>SHA-256 verification</span></a>
          </div>
        </li>
        <li class="nav-item">
          <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">Docs ▾</button>
          <div class="nav-dropdown" role="menu">
            <a href="/docs/"><strong>Documentation Center</strong><span>Guides, tutorials &amp; reference</span></a>
            <a href="/docs/getting-started/"><strong>Getting Started</strong><span>First steps with Syntax</span></a>
            <a href="/docs/privacy/"><strong>Privacy Guide</strong><span>Shields &amp; zero telemetry</span></a>
            <a href="/docs/keyboard-shortcuts/"><strong>Keyboard Shortcuts</strong><span>Power-user bindings</span></a>
            <a href="/docs/faq/"><strong>FAQ</strong><span>Common questions answered</span></a>
          </div>
        </li>
        <li class="nav-item">
          <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">Developers ▾</button>
          <div class="nav-dropdown" role="menu">
            <a href="/developers/"><strong>Developer Portal</strong><span>Build with Syntax</span></a>
            <a href="/developers/api/"><strong>API Documentation</strong><span>Web &amp; internal APIs</span></a>
            <a href="/developers/extensions/"><strong>Extensions</strong><span>Manifest V3 &amp; add-ons</span></a>
            <a href="/open-source/"><strong>Open Source</strong><span>Chromium &amp; BSD licensing</span></a>
            <a href="/changelog/"><strong>Changelog</strong><span>Release timeline</span></a>
          </div>
        </li>
        <li class="nav-item">
          <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">Community ▾</button>
          <div class="nav-dropdown" role="menu">
            <a href="/community/"><strong>Community Hub</strong><span>Connect &amp; collaborate</span></a>
            <a href="/community/discussions/"><strong>Discussions</strong><span>Public topics &amp; RFCs</span></a>
            <a href="/roadmap/"><strong>Roadmap</strong><span>Development milestones</span></a>
            <a href="/about/"><strong>About Syntax</strong><span>Mission, team &amp; brand</span></a>
          </div>
        </li>
        <li class="nav-item">
          <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">Support ▾</button>
          <div class="nav-dropdown" role="menu">
            <a href="/support/"><strong>Support Home</strong><span>Help &amp; resources</span></a>
            <a href="/support/help-center/"><strong>Help Center</strong><span>Guides &amp; troubleshooting</span></a>
            <a href="/support/report-a-bug/"><strong>Report a Bug</strong><span>Issue submission</span></a>
            <a href="/security/"><strong>Security Center</strong><span>Architecture &amp; disclosure</span></a>
          </div>
        </li>
      </ul>

      <div class="nav-actions">
        <button type="button" class="search-trigger-btn" data-open-search aria-label="Open site search">
          <span>🔍</span>
          <span>Search</span>
          <span class="search-kbd">Ctrl K</span>
        </button>
        <button class="icon-btn" id="themeToggle" type="button" title="Toggle theme" aria-label="Toggle theme">☀️</button>
        <a href="/downloads/" class="btn btn-primary btn-sm nav-cta-desktop">Downloads</a>
        <button class="icon-btn mobile-toggle" id="mobileMenuBtn" type="button" aria-label="Open navigation menu" aria-expanded="false">☰</button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer-backdrop" id="mobileDrawerBackdrop"></div>
  <aside class="mobile-drawer" id="mobileDrawer" aria-hidden="true" aria-label="Mobile Navigation">
    <div class="mobile-drawer-head">
      <a href="/" class="brand">
        <img src="/assets/img/logo.png" alt="Syntax Browser" width="28" height="28" />
        <span>Syntax Browser</span>
      </a>
      <button type="button" class="icon-btn" id="mobileDrawerClose" aria-label="Close navigation menu">✕</button>
    </div>
    <button type="button" class="search-trigger-btn" data-open-search style="width:100%;justify-content:space-between;">
      <span>🔍 Search 96+ pages...</span>
      <span class="search-kbd">/search/</span>
    </button>
    <nav class="mobile-drawer-nav" aria-label="Mobile Menu">
      <div style="padding:8px 4px;border-bottom:1px solid var(--border);"><a href="/" style="font-weight:600;color:var(--text);">Home</a></div>
      <details>
        <summary>Product &amp; Features <span>▾</span></summary>
        <ul>
          <li><a href="/browser/">Syntax Browser</a></li>
          <li><a href="/features/">All Features</a></li>
          <li><a href="/features/privacy/">Privacy</a></li>
          <li><a href="/features/security/">Security</a></li>
          <li><a href="/compare/">Compare</a></li>
          <li><a href="/system-requirements/">System Requirements</a></li>
        </ul>
      </details>
      <details>
        <summary>Downloads <span>▾</span></summary>
        <ul>
          <li><a href="/downloads/">All Downloads</a></li>
          <li><a href="/downloads/windows/">Windows</a></li>
          <li><a href="/downloads/macos/">macOS</a></li>
          <li><a href="/downloads/linux/">Linux</a></li>
          <li><a href="/downloads/android/">Android</a></li>
          <li><a href="/downloads/ios/">iOS</a></li>
          <li><a href="/installation/">Installation Guide</a></li>
        </ul>
      </details>
      <details>
        <summary>Documentation <span>▾</span></summary>
        <ul>
          <li><a href="/docs/">Docs Home</a></li>
          <li><a href="/docs/getting-started/">Getting Started</a></li>
          <li><a href="/docs/settings/">Settings</a></li>
          <li><a href="/docs/keyboard-shortcuts/">Keyboard Shortcuts</a></li>
          <li><a href="/docs/troubleshooting/">Troubleshooting</a></li>
          <li><a href="/docs/faq/">FAQ</a></li>
        </ul>
      </details>
      <details>
        <summary>Developers &amp; Community <span>▾</span></summary>
        <ul>
          <li><a href="/developers/">Developer Portal</a></li>
          <li><a href="/developers/api/">API Docs</a></li>
          <li><a href="/open-source/">Open Source</a></li>
          <li><a href="/community/">Community Hub</a></li>
          <li><a href="/roadmap/">Roadmap</a></li>
          <li><a href="/changelog/">Changelog</a></li>
        </ul>
      </details>
      <details>
        <summary>Support &amp; Legal <span>▾</span></summary>
        <ul>
          <li><a href="/support/">Support Center</a></li>
          <li><a href="/security/">Security Center</a></li>
          <li><a href="/policies/">All Policies</a></li>
          <li><a href="/policies/privacy/">Privacy Policy</a></li>
          <li><a href="/policies/terms/">Terms of Service</a></li>
          <li><a href="/contact/">Contact</a></li>
        </ul>
      </details>
    </nav>
    <a href="/downloads/" class="btn btn-primary" style="width:100%;">Download Portal</a>
  </aside>

  <div class="search-modal" id="syntaxSearchModal" role="dialog" aria-modal="true" aria-labelledby="modalSearchLabel" aria-hidden="true">
    <div class="search-modal-dialog">
      <div class="search-modal-input-wrap">
        <span aria-hidden="true">🔍</span>
        <label id="modalSearchLabel" for="modalSearchInput" class="dcf-sr">Search Syntax Browser</label>
        <input type="search" id="modalSearchInput" placeholder="Search documentation, downloads, features, policies..." autocomplete="off" />
        <button type="button" class="icon-btn" id="closeSearchModal" aria-label="Close search">✕</button>
      </div>
      <div class="search-modal-results" id="modalSearchResults"></div>
    </div>
  </div>
  `;
}

export function renderStaticFooterFallback() {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid" style="grid-template-columns: repeat(6, minmax(0, 1fr));">
        <div class="footer-col">
          <h4>Product</h4>
          <ul>
            <li><a href="/browser/">Browser</a></li>
            <li><a href="/features/">Features</a></li>
            <li><a href="/downloads/">Downloads</a></li>
            <li><a href="/system-requirements/">System Requirements</a></li>
            <li><a href="/compare/">Comparison</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Resources</h4>
          <ul>
            <li><a href="/docs/">Documentation</a></li>
            <li><a href="/installation/">Installation</a></li>
            <li><a href="/docs/getting-started/">Tutorials &amp; Guides</a></li>
            <li><a href="/docs/faq/">FAQ</a></li>
            <li><a href="/release-notes/">Release Notes</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Developers</h4>
          <ul>
            <li><a href="/developers/">Developer Portal</a></li>
            <li><a href="/developers/api/">API Documentation</a></li>
            <li><a href="/developers/extensions/">Extensions</a></li>
            <li><a href="/open-source/">Open Source</a></li>
            <li><a href="/developers/contribute/">Contribute</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Community</h4>
          <ul>
            <li><a href="/community/">Community</a></li>
            <li><a href="/community/discussions/">Discussions</a></li>
            <li><a href="/community/forum/">Forum</a></li>
            <li><a href="/community/events/">Events</a></li>
            <li><a href="/roadmap/">Roadmap</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="/support/help-center/">Help Center</a></li>
            <li><a href="/docs/troubleshooting/">Troubleshooting</a></li>
            <li><a href="/support/report-a-bug/">Report a Bug</a></li>
            <li><a href="/community/feedback/">Feedback</a></li>
            <li><a href="/contact/">Contact</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="/policies/privacy/">Privacy Policy</a></li>
            <li><a href="/policies/terms/">Terms of Service</a></li>
            <li><a href="/policies/cookies/">Cookie Policy</a></li>
            <li><a href="/policies/license/">Licenses</a></li>
            <li><a href="/accessibility/">Accessibility</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${CURRENT_YEAR} Syntax Browser by HarshGuruJi. All rights reserved.</span>
        <span><a href="/sitemap/">HTML Sitemap</a> • <a href="/sitemap.xml">XML Sitemap</a> • <a href="https://syntax.webguruji.online/">syntax.webguruji.online</a></span>
      </div>
    </div>
  </footer>
  <button type="button" class="back-to-top" id="backToTopBtn" aria-label="Back to top" title="Back to top">↑</button>
  `;
}

export function renderBreadcrumbs(crumbs) {
  const list = [{ label: 'Home', href: '/' }, ...(crumbs || [])];
  const html = list.map((c, idx) => {
    const isLast = idx === list.length - 1;
    if (isLast || !c.href) {
      return `<span aria-current="page">${escapeHtml(c.label)}</span>`;
    }
    return `<a href="${c.href}">${escapeHtml(c.label)}</a> <span aria-hidden="true">/</span>`;
  }).join(' ');
  return `<nav class="breadcrumb" aria-label="Breadcrumb">${html}</nav>`;
}

export function renderPage(route) {
  const canonical = `${SITE_URL}${route.url}`;
  const fullTitle = route.url === '/' ? route.title : `${route.title} | Syntax Browser`;
  const ogDesc = escapeHtml(route.description);

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': route.url === '/' ? 'WebSite' : 'WebPage',
    name: fullTitle,
    url: canonical,
    description: route.description,
    publisher: {
      '@type': 'Organization',
      name: 'HarshGuruJi',
      url: 'https://webguruji.online/'
    }
  });

  const mainHtml = route.customMain
    ? route.customMain
    : `
      <section class="page-hero">
        <div class="container">
          ${renderBreadcrumbs(route.breadcrumbs)}
          ${route.badge ? `<span class="badge ${route.badgeClass || ''}" style="margin-bottom:14px;">${escapeHtml(route.badge)}</span>` : ''}
          <h1>${escapeHtml(route.h1 || route.title)}</h1>
          <p>${escapeHtml(route.intro || route.description)}</p>
          ${route.cta ? `
            <div class="hero-cta" style="justify-content:flex-start;margin-top:20px;margin-bottom:0;">
              <a href="${route.cta.href}" class="btn btn-primary">${escapeHtml(route.cta.label)} →</a>
              ${route.secondaryCta ? `<a href="${route.secondaryCta.href}" class="btn btn-secondary">${escapeHtml(route.secondaryCta.label)}</a>` : ''}
            </div>
          ` : ''}
        </div>
      </section>
      <section class="section">
        <div class="container">
          ${route.toc ? tocBox(route.toc) : ''}
          ${route.bodyHtml}
          ${relatedResources(route.related)}
        </div>
      </section>
    `;

  const extraScripts = (route.scripts || [])
    .map((src) => `<script src="${src}" defer></script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${ogDesc}" />
  <link rel="icon" type="image/png" href="/assets/img/logo.png" />
  <link rel="canonical" href="${canonical}" />
  <meta name="robots" content="${route.robots || 'index, follow, max-image-preview:large'}" />
  <meta property="og:site_name" content="Syntax Browser" />
  <meta property="og:title" content="${escapeHtml(fullTitle)}" />
  <meta property="og:description" content="${ogDesc}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${SITE_URL}/assets/img/logo.png" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta property="og:image:alt" content="Syntax Browser official logo" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}" />
  <meta name="twitter:description" content="${ogDesc}" />
  <meta name="twitter:image" content="${SITE_URL}/assets/img/logo.png" />
  <link rel="stylesheet" href="/assets/css/styles.css" />
  <link rel="stylesheet" href="/assets/css/footer-premium.css" />
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
  ${renderHeader()}
  <main id="main-content">
    ${mainHtml}
  </main>
  ${renderStaticFooterFallback()}
  <script src="/assets/js/main.js"></script>
  <script src="/assets/js/footer-premium.js" defer></script>
  ${extraScripts}
</body>
</html>`;
}
