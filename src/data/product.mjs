import { callout, cardGrid, dataTable } from '../templates/page-blocks.mjs';

export const productRoutes = [
  {
    url: '/browser/',
    title: 'Syntax Browser Overview',
    h1: 'Inside Syntax Browser',
    description: 'Explore the architecture, Chromium foundation, syntax:// internal URLs, and privacy-first defaults of Syntax Browser.',
    category: 'Product',
    breadcrumbs: [{ label: 'Browser' }],
    badge: 'Product Overview',
    intro: 'A modern Chromium-based browser engineered for speed, privacy, and clean internal tooling.',
    cta: { label: 'View Downloads Portal', href: '/downloads/' },
    secondaryCta: { label: 'Explore Features', href: '/features/' },
    bodyHtml: `
      <div class="prose">
        <h2>Built on Chromium, Refined for Privacy</h2>
        <p>Syntax Browser uses the open-source Chromium rendering (Blink) and JavaScript (V8) engines for full web standards compatibility, while stripping out Google-specific telemetry, RLZ tracking, and background metrics uploads.</p>
        <h2>Custom <code>syntax://</code> Internal Scheme</h2>
        <p>Every internal browser surface is mapped cleanly under the <code>syntax://</code> scheme—such as <code>syntax://newtab</code>, <code>syntax://settings</code>, <code>syntax://flags</code>, <code>syntax://downloads</code>, and <code>syntax://about</code>—while preserving standard web compatibility.</p>
        ${dataTable(['Internal URL', 'Purpose'], [
          ['<code>syntax://newtab</code>', 'Clean, distraction-free New Tab page with theme &amp; quick search'],
          ['<code>syntax://settings</code>', 'Privacy, security, appearance, and search engine controls'],
          ['<code>syntax://flags</code>', 'Experimental browser flags and feature toggles'],
          ['<code>syntax://about</code>', 'Version info, Chromium base version, and HarshGuruJi attribution'],
          ['<code>syntax://downloads</code>', 'Local download manager and file verification']
        ])}
      </div>
    `,
    related: [
      { title: 'Features Overview', href: '/features/', desc: 'Deep dive into privacy, security & speed.' },
      { title: 'Compare Browsers', href: '/compare/', desc: 'How Syntax compares on telemetry and UI.' },
      { title: 'System Requirements', href: '/system-requirements/', desc: 'Supported OS and hardware specs.' }
    ]
  },
  {
    url: '/features/',
    title: 'Features — Syntax Browser',
    h1: 'Syntax Browser Features',
    description: 'Discover Syntax Browser features: zero-telemetry privacy, sandboxing, performance tuning, customization, and extension support.',
    category: 'Product',
    breadcrumbs: [{ label: 'Features' }],
    badge: 'Core Capabilities',
    intro: 'Designed around speed, privacy, and developer-grade ergonomics without unnecessary bloat.',
    bodyHtml: `
      ${cardGrid([
        { icon: '🛡️', title: 'Privacy Shields', body: 'Third-party cookie blocking, zero UMA telemetry, and clean DoH options.', cta: { label: 'Privacy Details', href: '/features/privacy/' } },
        { icon: '🔒', title: 'Hardened Security', body: 'HTTPS-First upgrades, Site Isolation, and multi-process sandboxing.', cta: { label: 'Security Details', href: '/features/security/' } },
        { icon: '⚡', title: 'Performance Tuning', body: 'Lean background footprint with Blink &amp; V8 hardware acceleration.', cta: { label: 'Performance', href: '/features/performance/' } },
        { icon: '🎨', title: 'Customization', body: 'Dark/light themes, clean New Tab layout, and configurable toolbar.', cta: { label: 'Customization', href: '/features/customization/' } },
        { icon: '🔄', title: 'Sync (Planned)', body: 'Optional encrypted sync architecture—never mandatory to use Syntax.', cta: { label: 'Sync Status', href: '/features/sync/' } },
        { icon: '🧩', title: 'Extensions', body: 'Compatible with standard Chromium Manifest V3 extensions.', cta: { label: 'Extensions', href: '/features/extensions/' } }
      ], 3)}
    `,
    related: [
      { title: 'Browser Overview', href: '/browser/', desc: 'Explore syntax:// internal URLs.' },
      { title: 'Documentation', href: '/docs/', desc: 'Learn how to configure every feature.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'See what is active vs. planned.' }
    ]
  },
  {
    url: '/features/privacy/',
    title: 'Privacy Features',
    h1: 'Zero-Telemetry Privacy',
    description: 'How Syntax Browser protects your privacy by removing telemetry, blocking third-party cookies, and keeping data local.',
    category: 'Product',
    breadcrumbs: [{ label: 'Features', href: '/features/' }, { label: 'Privacy' }],
    badge: 'Privacy',
    intro: 'Your browsing history, bookmarks, and sessions belong to you—never to analytics servers.',
    bodyHtml: `
      <div class="prose">
        <h2>What Syntax Removes</h2>
        <ul>
          <li><strong>No UMA Metrics Upload:</strong> Usage statistics and telemetry pings are disabled at the build level.</li>
          <li><strong>No RLZ Tracking:</strong> Promotional and search-partner tracking tokens are stripped.</li>
          <li><strong>No Background Crashpad Uploads:</strong> Crash reports are never uploaded silently without user consent.</li>
        </ul>
        <h2>Privacy-First Defaults</h2>
        <ul>
          <li><strong>Third-Party Cookie Blocking:</strong> Enabled by default with easy per-site exceptions.</li>
          <li><strong>DNS-over-HTTPS (DoH):</strong> Cleanly configurable in <code>syntax://settings</code>.</li>
          <li><strong>Local-First Storage:</strong> Bookmarks, history, and passwords stay on your device.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Privacy Policy', href: '/policies/privacy/', desc: 'Read our transparent privacy commitments.' },
      { title: 'Privacy Docs', href: '/docs/privacy/', desc: 'Configure privacy settings step by step.' },
      { title: 'Security Features', href: '/features/security/', desc: 'Sandboxing and HTTPS-First mode.' }
    ]
  },
  {
    url: '/features/security/',
    title: 'Security Features',
    h1: 'Security Architecture',
    description: 'Multi-process sandboxing, Site Isolation, HTTPS-First mode, and upstream Chromium security patches in Syntax Browser.',
    category: 'Product',
    breadcrumbs: [{ label: 'Features', href: '/features/' }, { label: 'Security' }],
    badge: 'Security',
    intro: 'Defense-in-depth protections inherited from Chromium and strengthened by privacy-first defaults.',
    bodyHtml: `
      <div class="prose">
        <h2>Core Protections</h2>
        <ul>
          <li><strong>Process Sandboxing:</strong> Each tab and renderer runs in an isolated OS sandbox to limit the impact of malicious web content.</li>
          <li><strong>Site Isolation:</strong> Separates pages from different websites into distinct OS processes.</li>
          <li><strong>HTTPS-First Mode:</strong> Automatically upgrades connections to HTTPS whenever supported.</li>
          <li><strong>Upstream Security Tracking:</strong> Built to incorporate Chromium security patches promptly.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Security Center', href: '/security/', desc: 'Vulnerability disclosure & advisories.' },
      { title: 'Checksums', href: '/downloads/checksums/', desc: 'Verify download integrity.' },
      { title: 'Security Docs', href: '/docs/security/', desc: 'User guide for browser security.' }
    ]
  },
  {
    url: '/features/performance/',
    title: 'Performance Features',
    h1: 'Engineered for Speed',
    description: 'Fast startup, lean memory usage, and GPU-accelerated rendering in Syntax Browser.',
    category: 'Product',
    breadcrumbs: [{ label: 'Features', href: '/features/' }, { label: 'Performance' }],
    badge: 'Performance',
    intro: 'Removing telemetry services and promotional bloat leaves more CPU and RAM for the tabs you actually use.',
    bodyHtml: `
      <div class="prose">
        <h2>Why Syntax Feels Lighter</h2>
        <ul>
          <li><strong>No Background Bloat:</strong> Fewer background update daemons, ad-feeds, and telemetry reporters competing for memory.</li>
          <li><strong>Blink &amp; V8 Engines:</strong> Proven Chromium rendering and JIT compilation for demanding web apps.</li>
          <li><strong>Hardware Acceleration:</strong> Supports GPU compositing and modern media codecs where available.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'System Requirements', href: '/system-requirements/', desc: 'Recommended hardware specs.' },
      { title: 'Browser Overview', href: '/browser/', desc: 'Technical architecture.' },
      { title: 'Troubleshooting', href: '/docs/troubleshooting/', desc: 'Performance tuning tips.' }
    ]
  },
  {
    url: '/features/customization/',
    title: 'Customization Features',
    h1: 'Tailored to Your Workflow',
    description: 'Customize Syntax Browser themes, New Tab page, toolbar density, and keyboard shortcuts.',
    category: 'Product',
    breadcrumbs: [{ label: 'Features', href: '/features/' }, { label: 'Customization' }],
    badge: 'Customization',
    intro: 'Clean dark and light modes, distraction-free New Tab, and flexible settings.',
    bodyHtml: `
      <div class="prose">
        <h2>Personalize Without Bloat</h2>
        <ul>
          <li><strong>Dark &amp; Light Themes:</strong> Follows system preference or your explicit choice.</li>
          <li><strong>Clean New Tab (<code>syntax://newtab</code>):</strong> Quick search bar, pinned shortcuts, and zero unsolicited news feeds.</li>
          <li><strong>Profiles:</strong> Separate work, personal, and development environments cleanly.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Interface Docs', href: '/docs/interface/', desc: 'Explore browser UI elements.' },
      { title: 'Profiles Guide', href: '/docs/profiles/', desc: 'Manage multiple browser profiles.' },
      { title: 'Settings Docs', href: '/docs/settings/', desc: 'Full settings reference.' }
    ]
  },
  {
    url: '/features/sync/',
    title: 'Sync Architecture (Planned)',
    h1: 'Sync — Planned Feature',
    description: 'Status and design goals for optional, privacy-respecting browser sync in Syntax Browser.',
    category: 'Product',
    breadcrumbs: [{ label: 'Features', href: '/features/' }, { label: 'Sync' }],
    badge: 'Planned',
    badgeClass: 'badge-planned',
    intro: 'Optional sync is planned for a future release after Syntax 1.0 core stability. Local-first usage will always remain supported without an account.',
    bodyHtml: `
      <div class="prose">
        ${callout('Availability Notice', 'Cloud sync is <strong>not yet available</strong> in <code>v0.9.0-beta</code>. You can export and import bookmarks locally via HTML files.')}
        <h2>Design Principles for Future Sync</h2>
        <ul>
          <li><strong>100% Optional:</strong> Syntax Browser will never require an account to function.</li>
          <li><strong>End-to-End Encrypted:</strong> Bookmarks and settings should be encrypted client-side before leaving your device.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Sync Documentation', href: '/docs/sync/', desc: 'Local backup & future sync details.' },
      { title: 'Bookmarks Guide', href: '/docs/bookmarks/', desc: 'Export and import bookmarks.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Track upcoming milestones.' }
    ]
  },
  {
    url: '/features/extensions/',
    title: 'Extensions Support',
    h1: 'Extensions & Add-ons',
    description: 'Use standard Chromium Manifest V3 extensions in Syntax Browser.',
    category: 'Product',
    breadcrumbs: [{ label: 'Features', href: '/features/' }, { label: 'Extensions' }],
    badge: 'Extensions',
    intro: 'Extend Syntax Browser with developer tools, password managers, and productivity add-ons.',
    bodyHtml: `
      <div class="prose">
        <h2>Chromium Extension Compatibility</h2>
        <p>Syntax Browser supports standard Chromium extensions (Manifest V3) managed via <code>syntax://extensions</code>. You can also load unpacked extensions during local development using Developer Mode.</p>
        <h2>Security &amp; Permissions</h2>
        <p>Review extension permissions carefully before installing. Syntax isolates extension processes and allows per-site access restrictions.</p>
      </div>
    `,
    related: [
      { title: 'Extensions User Guide', href: '/docs/extensions/', desc: 'Installing & managing extensions.' },
      { title: 'Extension Development', href: '/developers/extensions/', desc: 'Build extensions for Syntax.' },
      { title: 'Developer Portal', href: '/developers/', desc: 'APIs and tools.' }
    ]
  },
  {
    url: '/compare/',
    title: 'Compare Syntax Browser',
    h1: 'How Syntax Compares',
    description: 'Transparent comparison of Syntax Browser design goals against mainstream Chromium browsers.',
    category: 'Product',
    breadcrumbs: [{ label: 'Compare' }],
    badge: 'Comparison',
    intro: 'A factual overview of how Syntax Browser approaches telemetry, accounts, and UI compared to typical mainstream browsers.',
    bodyHtml: `
      <div class="prose">
        ${dataTable(['Capability', 'Syntax Browser (Target)', 'Typical Mainstream Browsers'], [
          ['Rendering &amp; JS Engine', 'Chromium (Blink + V8)', 'Chromium / Gecko / WebKit'],
          ['Background Telemetry / UMA', '<strong>Disabled by default</strong>', 'Enabled by default (opt-out)'],
          ['Mandatory Account Sign-In', '<strong>Never required</strong>', 'Often prompted on first run'],
          ['New Tab Ad/News Feeds', '<strong>None</strong> (clean workspace)', 'Often enabled by default'],
          ['Third-Party Cookies', '<strong>Blocked by default</strong>', 'Varies by browser'],
          ['Internal URLs', '<code>syntax://</code> scheme', '<code>chrome://</code> / <code>about:</code>']
        ])}
        ${callout('Note', 'Syntax Browser is currently in <code>v0.9.0-beta</code> development. Check the <a href="/roadmap/">Roadmap</a> for release status.')}
      </div>
    `,
    related: [
      { title: 'Privacy Features', href: '/features/privacy/', desc: 'Zero-telemetry details.' },
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Check platform availability.' },
      { title: 'FAQ', href: '/docs/faq/', desc: 'Common questions.' }
    ]
  },
  {
    url: '/system-requirements/',
    title: 'System Requirements',
    h1: 'System Requirements',
    description: 'Minimum and recommended OS and hardware specifications for running Syntax Browser.',
    category: 'Product',
    breadcrumbs: [{ label: 'System Requirements' }],
    badge: 'Specifications',
    intro: 'Minimum and recommended hardware and operating system requirements for Syntax Browser v0.9.0-beta.',
    bodyHtml: `
      <div class="prose">
        ${dataTable(['Platform', 'Minimum OS', 'Architecture', 'Memory &amp; Disk'], [
          ['Windows', 'Windows 10 (64-bit) or Windows 11', 'x86_64 / ARM64', '4 GB RAM (8 GB rec.), 500 MB free'],
          ['macOS', 'macOS 12 Monterey or later', 'Apple Silicon (M1+) / Intel', '4 GB RAM (8 GB rec.), 600 MB free'],
          ['Linux', 'Ubuntu 20.04+, Debian 11+, Fedora 36+ (glibc 2.31+)', 'x86_64 / aarch64', '4 GB RAM (8 GB rec.), 500 MB free'],
          ['Android', 'Android 7.0 (API 24) or later', 'ARM64 / x86_64', '2 GB RAM, 20 MB free'],
          ['iOS', 'Status: Planned', 'ARM64', 'TBD']
        ])}
      </div>
    `,
    related: [
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Platform build status.' },
      { title: 'Installation Guide', href: '/installation/', desc: 'How to install Syntax.' },
      { title: 'Troubleshooting', href: '/docs/troubleshooting/', desc: 'Fix startup or OS issues.' }
    ]
  }
];
