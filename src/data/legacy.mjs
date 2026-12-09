import { callout } from '../templates/page-blocks.mjs';

// Preserve existing legacy routes referenced by version.json and MASTER_PROMPT.md
export const legacyRoutes = [
  {
    url: '/download/',
    title: 'Download Syntax Browser (Legacy Route)',
    h1: 'Download Syntax Browser',
    description: 'Upcoming download builds for Syntax Browser (Windows, macOS, Linux) by HarshGuruJi.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Download' }],
    badge: 'Upcoming • v0.9.0-beta',
    badgeClass: 'badge-upcoming',
    intro: 'Syntax Browser is currently in active development. Visit our full Downloads Portal for all desktop and mobile platforms.',
    cta: { label: 'Open Full Downloads Portal', href: '/downloads/' },
    bodyHtml: `
      <div class="prose">
        ${callout('Canonical Portal', 'This route is preserved for compatibility with <code>version.json</code>. See the full <a href="/downloads/">Downloads Portal</a> for Windows, macOS, Linux, Android, iOS, Beta, Nightly, and SHA-256 checksums.')}
      </div>
    `
  },
  {
    url: '/privacy-policy/',
    title: 'Privacy Policy (Legacy Route)',
    h1: 'Syntax Browser Privacy Policy',
    description: 'Official Privacy Policy for Syntax Browser by HarshGuruJi.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Privacy Policy' }],
    badge: 'Privacy',
    intro: 'Zero telemetry, local-first browsing data, and transparent website practices.',
    cta: { label: 'View Full Policies Directory', href: '/policies/privacy/' },
    bodyHtml: `
      <div class="prose">
        ${callout('Updated Location', 'This route is preserved for browser deep-link compatibility. Our complete policy is also maintained at <a href="/policies/privacy/">/policies/privacy/</a>.')}
        <p>Syntax Browser removes Google UMA metrics, RLZ tracking, and silent background pings. Bookmarks, history, and passwords remain locally on your device.</p>
      </div>
    `
  },
  {
    url: '/terms/',
    title: 'Terms of Service (Legacy Route)',
    h1: 'Terms of Service',
    description: 'Terms of Service and open-source Chromium attribution for Syntax Browser.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Terms' }],
    badge: 'Legal',
    intro: 'Terms governing Syntax Browser and syntax.webguruji.online.',
    cta: { label: 'View Full Terms', href: '/policies/terms/' },
    bodyHtml: `
      <div class="prose">
        ${callout('Updated Location', 'This route is preserved for compatibility. Read the full terms at <a href="/policies/terms/">/policies/terms/</a> and open-source notices at <a href="/policies/license/">/policies/license/</a>.')}
      </div>
    `
  },
  {
    url: '/welcome/',
    title: 'Welcome to Syntax Browser',
    h1: 'Welcome to Syntax Browser',
    description: 'First-run onboarding guide for Syntax Browser by HarshGuruJi.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Welcome' }],
    badge: 'First Run',
    intro: 'Thank you for choosing Syntax Browser—fast, private, and built without background telemetry.',
    cta: { label: 'Read Getting Started Docs', href: '/docs/getting-started/' },
    bodyHtml: `
      <div class="prose">
        <h2>Quick First-Run Checklist</h2>
        <ol>
          <li>Explore <a href="/docs/interface/">the Interface &amp; <code>syntax://</code> URLs</a>.</li>
          <li>Review your <a href="/docs/privacy/">Privacy Controls</a> in <code>syntax://settings</code>.</li>
          <li>Import bookmarks via <code>syntax://bookmarks</code> or configure <a href="/docs/extensions/">Extensions</a>.</li>
        </ol>
      </div>
    `
  }
];
