import { callout, cardGrid } from '../templates/page-blocks.mjs';

const LEGAL_NOTICE = callout(
  'Pre-Launch Legal Review Notice',
  'Syntax Browser is currently in active pre-release development by HarshGuruJi. Organization-specific legal entity details and jurisdiction fields should be reviewed and verified prior to commercial or 1.0 production launch.'
);

export const policyRoutes = [
  {
    url: '/policies/',
    title: 'Policies & Legal Center',
    h1: 'Policies & Legal Directory',
    description: 'Official legal documents, privacy policy, terms of service, cookie policy, and transparency reports for Syntax Browser.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Policies' }],
    badge: 'Legal & Policies',
    intro: 'Transparent, readable policies governing Syntax Browser and the syntax.webguruji.online website.',
    bodyHtml: `
      ${LEGAL_NOTICE}
      ${cardGrid([
        { title: 'Privacy Policy', body: 'Zero telemetry, local browser storage, and website practices.', cta: { label: 'Read Privacy', href: '/policies/privacy/' } },
        { title: 'Terms of Service', body: 'Conditions for using Syntax Browser and this website.', cta: { label: 'Read Terms', href: '/policies/terms/' } },
        { title: 'Cookie Policy', body: 'How this static site uses localStorage (and zero tracking cookies).', cta: { label: 'Read Cookies', href: '/policies/cookies/' } },
        { title: 'License Agreement', body: 'Chromium BSD-3-Clause and open-source attributions.', cta: { label: 'Read License', href: '/policies/license/' } },
        { title: 'Acceptable Use Policy', body: 'Responsible use of public web resources and community channels.', cta: { label: 'Read AUP', href: '/policies/acceptable-use/' } },
        { title: 'Disclaimer', body: 'Warranty disclaimers and pre-release software notices.', cta: { label: 'Read Disclaimer', href: '/policies/disclaimer/' } },
        { title: 'Copyright & DMCA', body: 'Intellectual property and takedown notice procedure.', cta: { label: 'Read DMCA', href: '/policies/dmca/' } },
        { title: 'Data Retention', body: 'What little data is stored locally and how to clear it.', cta: { label: 'Read Retention', href: '/policies/data-retention/' } },
        { title: 'Transparency Report', body: 'Public disclosure of data requests and security notices.', cta: { label: 'Read Report', href: '/policies/transparency/' } }
      ], 3)}
    `,
    related: [
      { title: 'Security Center', href: '/security/', desc: 'Security practices & disclosure.' },
      { title: 'Accessibility', href: '/accessibility/', desc: 'Accessibility commitment.' },
      { title: 'Open Source', href: '/open-source/', desc: 'Upstream Chromium licensing.' }
    ]
  },
  {
    url: '/policies/privacy/',
    title: 'Privacy Policy — Syntax Browser',
    h1: 'Privacy Policy',
    description: 'Official Privacy Policy for Syntax Browser and syntax.webguruji.online: zero telemetry, local-first storage, and no data selling.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Policies', href: '/policies/' }, { label: 'Privacy Policy' }],
    badge: 'Updated: December 2026',
    intro: 'Syntax Browser is engineered around zero background telemetry and local-first data storage.',
    bodyHtml: `
      <div class="prose">
        ${LEGAL_NOTICE}
        <h2>1. Syntax Browser Software</h2>
        <ul>
          <li><strong>Zero Telemetry:</strong> Syntax Browser removes Google UMA metrics, RLZ tracking, and silent background pings.</li>
          <li><strong>Local Storage:</strong> Bookmarks, browsing history, cache, and saved passwords remain locally on your device.</li>
          <li><strong>Optional Network Requests:</strong> Network requests occur only for websites you visit, your chosen search engine, optional DNS-over-HTTPS, or explicit version checks against <code>https://syntax.webguruji.online/version.json</code>.</li>
        </ul>
        <h2>2. This Website (<code>syntax.webguruji.online</code>)</h2>
        <ul>
          <li>This static website is hosted on GitHub Pages. Standard web server logs (such as IP address and user agent) may be processed by GitHub Pages infrastructure for security and delivery.</li>
          <li>We store your dark/light theme preference locally in your browser's <code>localStorage</code> (key: <code>syntax-theme</code>).</li>
          <li>We do not sell personal data or run third-party advertising trackers.</li>
        </ul>
        <h2>3. Contact</h2>
        <p>Questions about privacy can be directed through our <a href="/contact/">Contact page</a>.</p>
      </div>
    `,
    related: [
      { title: 'Cookie Policy', href: '/policies/cookies/', desc: 'How localStorage & cookies work here.' },
      { title: 'Data Retention', href: '/policies/data-retention/', desc: 'Retention & deletion practices.' },
      { title: 'Privacy Features', href: '/features/privacy/', desc: 'Technical privacy architecture.' }
    ]
  },
  {
    url: '/policies/terms/',
    title: 'Terms of Service — Syntax Browser',
    h1: 'Terms of Service',
    description: 'Terms of Service governing the use of Syntax Browser software and the syntax.webguruji.online website.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Policies', href: '/policies/' }, { label: 'Terms of Service' }],
    badge: 'Updated: December 2026',
    intro: 'Please read these terms carefully before using Syntax Browser or syntax.webguruji.online.',
    bodyHtml: `
      <div class="prose">
        ${LEGAL_NOTICE}
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing <code>https://syntax.webguruji.online/</code> or using Syntax Browser, you agree to these Terms of Service and our <a href="/policies/privacy/">Privacy Policy</a>.</p>
        <h2>2. Open-Source License</h2>
        <p>Syntax Browser incorporates open-source Chromium components licensed under the BSD-3-Clause License and other third-party open-source licenses. See <a href="/policies/license/">License Agreement</a>.</p>
        <h2>3. Acceptable Use</h2>
        <p>You agree not to misuse this website, attempt unauthorized access, or distribute modified binaries falsely branded as official HarshGuruJi releases.</p>
        <h2>4. Disclaimer &amp; Limitation of Liability</h2>
        <p>Syntax Browser (including upcoming beta releases) is provided "AS IS" without warranties of any kind, to the fullest extent permitted by law.</p>
      </div>
    `,
    related: [
      { title: 'License Agreement', href: '/policies/license/', desc: 'Open-source terms.' },
      { title: 'Acceptable Use', href: '/policies/acceptable-use/', desc: 'Permitted & prohibited conduct.' },
      { title: 'Disclaimer', href: '/policies/disclaimer/', desc: 'Pre-release & warranty notices.' }
    ]
  },
  {
    url: '/policies/cookies/',
    title: 'Cookie Policy',
    h1: 'Cookie & Local Storage Policy',
    description: 'How syntax.webguruji.online uses browser storage and why we do not use advertising or tracking cookies.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Policies', href: '/policies/' }, { label: 'Cookie Policy' }],
    badge: 'Updated: December 2026',
    intro: 'Transparency about browser storage on syntax.webguruji.online.',
    bodyHtml: `
      <div class="prose">
        <h2>1. No Advertising or Analytics Cookies</h2>
        <p><code>syntax.webguruji.online</code> does not set third-party advertising, behavioral tracking, or cross-site analytics cookies.</p>
        <h2>2. Essential Local Storage</h2>
        <p>We use browser <code>localStorage</code> solely to remember your chosen theme (<code>syntax-theme</code>: <code>dark</code> or <code>light</code>) so the site renders comfortably across page loads.</p>
        <h2>3. Managing Storage</h2>
        <p>You can clear <code>localStorage</code> or block cookies anytime in your browser settings without losing access to any public documentation on this website.</p>
      </div>
    `,
    related: [
      { title: 'Privacy Policy', href: '/policies/privacy/', desc: 'Full privacy practices.' },
      { title: 'Data Retention', href: '/policies/data-retention/', desc: 'How long data is kept.' },
      { title: 'Privacy Docs', href: '/docs/privacy/', desc: 'Cookie blocking in Syntax Browser.' }
    ]
  },
  {
    url: '/policies/license/',
    title: 'License Agreement',
    h1: 'Software License & Open Source Notices',
    description: 'Open-source licensing details for Syntax Browser and Chromium third-party components.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Policies', href: '/policies/' }, { label: 'License' }],
    badge: 'Open Source',
    intro: 'Syntax Browser is built on Chromium and honors all upstream open-source licenses.',
    bodyHtml: `
      <div class="prose">
        ${LEGAL_NOTICE}
        <h2>Chromium BSD-3-Clause License</h2>
        <p>Portions of Syntax Browser are derived from the Chromium project and are governed by the Chromium BSD-3-Clause License and respective third-party component licenses (Blink, V8, BoringSSL, Skia, ICU, FFmpeg).</p>
        <h2>Brand &amp; Trademarks</h2>
        <p>The "Syntax Browser" name, HarshGuruJi branding, and official logos in <code>/assets/img/</code> remain the property of HarshGuruJi and may not be used to imply endorsement of unofficial forks.</p>
      </div>
    `,
    related: [
      { title: 'Open Source', href: '/open-source/', desc: 'Open-source overview.' },
      { title: 'Brand Guidelines', href: '/about/brand/', desc: 'Logo & naming rules.' },
      { title: 'Terms of Service', href: '/policies/terms/', desc: 'Website & software terms.' }
    ]
  },
  {
    url: '/policies/acceptable-use/',
    title: 'Acceptable Use Policy',
    h1: 'Acceptable Use Policy',
    description: 'Rules for using syntax.webguruji.online, community channels, and Syntax Browser resources.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Policies', href: '/policies/' }, { label: 'Acceptable Use' }],
    badge: 'Policy',
    intro: 'Guidelines to keep Syntax Browser infrastructure safe and reliable for all visitors.',
    bodyHtml: `
      <div class="prose">
        <h2>Prohibited Activities</h2>
        <ul>
          <li>Attempting denial-of-service attacks, scraping at abusive rates, or probing non-public infrastructure.</li>
          <li>Distributing malware or tampered installers pretending to be official Syntax Browser builds.</li>
          <li>Harassment, spam, or abusive behavior in community discussions or support channels.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Community Guidelines', href: '/community/guidelines/', desc: 'Community code of conduct.' },
      { title: 'Terms of Service', href: '/policies/terms/', desc: 'General terms.' },
      { title: 'Security Disclosure', href: '/security/report-vulnerability/', desc: 'Authorized security testing rules.' }
    ]
  },
  {
    url: '/policies/disclaimer/',
    title: 'Disclaimer',
    h1: 'General & Pre-Release Disclaimer',
    description: 'Important disclaimers regarding upcoming pre-release builds and external links on syntax.webguruji.online.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Policies', href: '/policies/' }, { label: 'Disclaimer' }],
    badge: 'Disclaimer',
    intro: 'Clarity regarding pre-release software status and third-party links.',
    bodyHtml: `
      <div class="prose">
        <h2>Pre-Release Software</h2>
        <p>Syntax Browser is currently in active development (<code>v0.9.0-beta</code> upcoming). Features, UI layouts, and platform timelines described on this site may evolve prior to <code>1.0</code>.</p>
        <h2>External Links</h2>
        <p>This website links to external resources such as GitHub and <code>webguruji.online</code>. We are not responsible for the content or privacy practices of third-party websites.</p>
      </div>
    `,
    related: [
      { title: 'Terms of Service', href: '/policies/terms/', desc: 'Full terms & liability.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Current development status.' },
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Platform build status.' }
    ]
  },
  {
    url: '/policies/dmca/',
    title: 'Copyright & DMCA Policy',
    h1: 'Copyright & DMCA Notice',
    description: 'How to submit a copyright or DMCA notice regarding content on syntax.webguruji.online.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Policies', href: '/policies/' }, { label: 'DMCA' }],
    badge: 'Copyright',
    intro: 'We respect intellectual property rights and respond promptly to valid copyright notices.',
    bodyHtml: `
      <div class="prose">
        ${LEGAL_NOTICE}
        <h2>Submitting a Notice</h2>
        <p>If you believe content hosted on <code>syntax.webguruji.online</code> infringes your copyright, please contact us via <a href="/contact/">/contact/</a> with:</p>
        <ul>
          <li>Identification of the copyrighted work claimed to be infringed.</li>
          <li>The exact URL on <code>syntax.webguruji.online</code> where the material is located.</li>
          <li>Your contact information and a good-faith statement of authorization.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'License Agreement', href: '/policies/license/', desc: 'Open-source & brand rights.' },
      { title: 'Contact Us', href: '/contact/', desc: 'Reach the HarshGuruJi team.' },
      { title: 'Policies Directory', href: '/policies/', desc: 'All legal documents.' }
    ]
  },
  {
    url: '/policies/data-retention/',
    title: 'Data Retention Policy',
    h1: 'Data Retention Policy',
    description: 'How long data is retained by Syntax Browser and syntax.webguruji.online.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Policies', href: '/policies/' }, { label: 'Data Retention' }],
    badge: 'Data Retention',
    intro: 'Because Syntax Browser does not collect telemetry and this website has no user database, personal data retention is minimal.',
    bodyHtml: `
      <div class="prose">
        <h2>Browser Data</h2>
        <p>History, bookmarks, cookies, and cache are stored locally on your device until you clear them or uninstall the browser.</p>
        <h2>Website Storage</h2>
        <p>Theme preference (<code>syntax-theme</code>) persists in your browser's <code>localStorage</code> until you clear site data. No user accounts or server-side profiles are maintained on this static site.</p>
      </div>
    `,
    related: [
      { title: 'Privacy Policy', href: '/policies/privacy/', desc: 'Full privacy overview.' },
      { title: 'Cookie Policy', href: '/policies/cookies/', desc: 'Local storage details.' },
      { title: 'Transparency Report', href: '/policies/transparency/', desc: 'Data request disclosures.' }
    ]
  },
  {
    url: '/policies/transparency/',
    title: 'Transparency Report',
    h1: 'Transparency Report',
    description: 'Public transparency report for Syntax Browser and syntax.webguruji.online.',
    category: 'Policies',
    breadcrumbs: [{ label: 'Policies', href: '/policies/' }, { label: 'Transparency' }],
    badge: 'Transparency',
    intro: 'Our commitment to open reporting of government data requests and security advisories.',
    bodyHtml: `
      <div class="prose">
        <h2>Data Requests Received</h2>
        <p>As of December 2026, Syntax Browser / HarshGuruJi has received <strong>0</strong> government or third-party user data requests. Because Syntax Browser collects zero telemetry and this website requires no accounts, we hold no user browsing records.</p>
      </div>
    `,
    related: [
      { title: 'Privacy Policy', href: '/policies/privacy/', desc: 'Zero-telemetry commitments.' },
      { title: 'Security Center', href: '/security/', desc: 'Security disclosures.' },
      { title: 'Policies Directory', href: '/policies/', desc: 'All policies.' }
    ]
  }
];
