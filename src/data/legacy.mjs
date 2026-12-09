import { callout } from '../templates/page-blocks.mjs';

export const legacyRoutes = [
  {
    url: '/download/',
    title: 'Download Syntax Browser',
    h1: 'Download Syntax Browser v0.9.0-beta',
    description: 'Download Syntax Browser v0.9.0-beta for Windows, macOS, Linux, and Android.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Download' }],
    badge: 'v0.9.0-beta • Live',
    badgeClass: 'badge-active',
    intro: 'Direct downloads for Windows, macOS, Linux, and Android are live in the Downloads Portal.',
    cta: { label: 'Open Downloads Portal', href: '/downloads/' },
    bodyHtml: `
      <div class="prose">
        ${callout('Direct Downloads Live', 'Visit <a href="/downloads/">/downloads/</a> to download Syntax Browser <code>v0.9.0-beta</code> for Windows, macOS, Linux, and Android.')}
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
        ${callout('Updated Location', 'Our complete policy is maintained at <a href="/policies/privacy/">/policies/privacy/</a>.')}
        <p>Syntax Browser removes background telemetry and keeps bookmarks, history, and preferences locally on your device.</p>
      </div>
    `
  },
  {
    url: '/terms/',
    title: 'Terms of Service (Legacy Route)',
    h1: 'Terms of Service',
    description: 'Terms of Service and open-source attribution for Syntax Browser.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Terms' }],
    badge: 'Legal',
    intro: 'Terms governing Syntax Browser and syntax.webguruji.online.',
    cta: { label: 'View Full Terms', href: '/policies/terms/' },
    bodyHtml: `
      <div class="prose">
        ${callout('Updated Location', 'Read the full terms at <a href="/policies/terms/">/policies/terms/</a> and open-source notices at <a href="/policies/license/">/policies/license/</a>.')}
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
    intro: 'Thank you for choosing Syntax Browser—fast, private, with Google Search and built-in Syntax Shield.',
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
