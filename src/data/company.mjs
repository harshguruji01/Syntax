import { callout, cardGrid, dataTable, syntaxForm } from '../templates/page-blocks.mjs';

export const companyRoutes = [
  {
    url: '/',
    title: 'Syntax Browser — Fast, Private Chromium Browser by HarshGuruJi',
    description: 'Syntax Browser (Syntax) by HarshGuruJi is an upcoming privacy-first, Chromium-powered web browser engineered for speed, zero telemetry, and clean developer-grade ergonomics.',
    category: 'Company',
    keywords: 'syntax browser, harshguruji, chromium, privacy, syntax://, web browser',
    customMain: `
    <section class="hero">
      <div class="container">
        <span class="badge badge-upcoming">
          <span class="pulse-dot"></span>
          Upcoming Release • v0.9.0-beta In Development
        </span>

        <h1>
          Meet <span class="gradient-text">Syntax Browser</span>.<br />
          Fast. Private. Built by HarshGuruJi.
        </h1>

        <p class="lead">
          A next-generation, Chromium-powered browser crafted from the ground up with custom
          <code>syntax://</code> internals, zero background telemetry, built-in privacy shields,
          and a distraction-free workspace.
        </p>

        <div class="hero-cta">
          <a href="/downloads/" class="btn btn-primary">
            <span id="detectedOsText">Upcoming Build for Desktop</span> →
          </a>
          <a href="/features/" class="btn btn-secondary">Explore Features</a>
          <a href="/docs/" class="btn btn-secondary">Read Documentation</a>
        </div>

        <p class="hero-meta">
          Short Name: <strong>Syntax</strong> &nbsp;•&nbsp; Full Name: <strong>Syntax Browser</strong> &nbsp;•&nbsp; Engine: <strong>Chromium</strong> &nbsp;•&nbsp; Publisher: <strong>HarshGuruJi</strong>
        </p>

        <div class="browser-mockup" aria-label="Syntax Browser UI Preview">
          <div class="browser-chrome">
            <div class="browser-tabs">
              <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <div class="tab active"><span>⚡</span><span>New Tab — Syntax</span></div>
              <div class="tab"><span>🛡️</span><span>syntax://settings</span></div>
              <div class="tab"><span>🌐</span><span>syntax.webguruji.online</span></div>
            </div>
          </div>
          <div class="browser-toolbar">
            <span style="color:var(--text-soft);font-size:0.9rem;">← &nbsp; → &nbsp; ↻</span>
            <div class="omnibox"><span class="omnibox-scheme">syntax://</span><span>newtab</span></div>
            <span class="shield-pill">🛡️ Syntax Shield: ON</span>
          </div>
          <div class="browser-viewport">
            <div style="text-align:center;">
              <img src="/assets/img/logo.png" alt="Syntax Browser" style="width:54px;height:54px;margin:0 auto 10px;" />
              <div style="font-weight:700;font-size:1.25rem;">Syntax Browser</div>
              <div style="font-size:0.84rem;color:var(--text-muted);">Upcoming Release Preview • By HarshGuruJi</div>
            </div>
            <div class="ntp-search">
              <span>Search privately or enter a <code>syntax://</code> URL...</span>
              <span style="color:var(--accent);">⌘K</span>
            </div>
            <div class="ntp-tiles">
              <div class="ntp-tile"><strong>syntax://about</strong>Version &amp; Build</div>
              <div class="ntp-tile"><strong>syntax://settings</strong>Privacy &amp; UI</div>
              <div class="ntp-tile"><strong>syntax://flags</strong>Experiments</div>
              <div class="ntp-tile"><strong>webguruji.online</strong>HarshGuruJi Hub</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2>Why Syntax Browser?</h2>
          <p>Everything great about Chromium's speed and web compatibility—stripped of bloat and re-engineered for privacy and clarity.</p>
        </div>
        ${cardGrid([
          { icon: '🛡️', title: 'Zero Background Telemetry', body: 'No UMA metrics uploads, no RLZ tracking, and no silent background pings. Your browsing stays strictly on your device.', href: '/features/privacy/' },
          { icon: '⚡', title: 'Chromium Speed & Compatibility', body: 'Built on the Chromium rendering and V8 JavaScript engines so modern web apps, DevTools, and extensions work reliably.', href: '/features/performance/' },
          { icon: '⌨️', title: 'Custom syntax:// Internals', body: 'Clean internal pages including <code>syntax://newtab</code>, <code>syntax://settings</code>, <code>syntax://flags</code>, and <code>syntax://about</code>.', href: '/browser/' },
          { icon: '🔒', title: 'HTTPS-First & Sandboxing', body: 'Site Isolation, multi-process sandboxing, third-party cookie blocking, and DNS-over-HTTPS support out of the box.', href: '/features/security/' },
          { icon: '🧩', title: 'Extension Ecosystem', body: 'Designed for standard Chromium Manifest V3 extensions without proprietary lock-in or bloated store wrappers.', href: '/features/extensions/' },
          { icon: '📚', title: 'Open Documentation & Portal', body: 'Public documentation, developer guides, transparent policies, and release tracking—all free to read with no login required.', href: '/docs/' }
        ], 3)}
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2>Explore the Syntax Ecosystem</h2>
          <p>Jump straight into downloads, documentation, developer resources, or our public roadmap.</p>
        </div>
        ${cardGrid([
          { badge: 'Phase 1 • Active', badgeClass: 'badge-active', title: 'Official Web Portal', body: '96 public pages covering product specs, documentation, legal policies, and support resources.', cta: { label: 'Browse Sitemap', href: '/sitemap/' } },
          { badge: 'Phase 2 • In Progress', badgeClass: 'badge-coming', title: 'Chromium Fork & Branding', body: 'Custom <code>syntax://</code> scheme mapping, logo replacement, and stripped telemetry build configuration.', cta: { label: 'Developer Center', href: '/developers/' } },
          { badge: 'Phase 3 • Upcoming', badgeClass: 'badge-upcoming', title: 'Public Beta (v0.9.0-beta)', body: 'Early-access desktop builds with SHA-256 verification and transparent release notes.', cta: { label: 'Downloads Portal', href: '/downloads/' } },
          { badge: 'Phase 4 • Target', badgeClass: 'badge-planned', title: 'Syntax 1.0 Release', body: 'Cross-platform launch with manifest update checks via <code>syntax.webguruji.online/version.json</code>.', cta: { label: 'View Roadmap', href: '/roadmap/' } }
        ], 4)}
      </div>
    </section>
    `
  },
  {
    url: '/about/',
    title: 'About Syntax Browser',
    h1: 'About Syntax Browser',
    description: 'Learn about Syntax Browser, its creator HarshGuruJi, and the vision behind a fast, privacy-first Chromium browser.',
    category: 'Company',
    breadcrumbs: [{ label: 'About' }],
    badge: 'Company & Vision',
    intro: 'Syntax Browser is an independent browser project created by Harsh Patel (HarshGuruJi) as part of the webguruji.online ecosystem.',
    toc: [
      { id: 'overview', title: 'Project Overview' },
      { id: 'philosophy', title: 'Core Engineering Philosophy' },
      { id: 'ecosystem', title: 'HarshGuruJi Ecosystem' }
    ],
    bodyHtml: `
      <div class="prose">
        <h2 id="overview">Project Overview</h2>
        <p><strong>Syntax Browser</strong> (short name: <strong>Syntax</strong>) is an upcoming Chromium-based web browser built to give everyday users and developers modern web compatibility without background telemetry, ad-tech bloat, or forced account sign-ins.</p>
        <p>Managed under the <code>com.harshguruji.syntax</code> identity, Syntax pairs upstream Chromium speed with custom <code>syntax://</code> internal surfaces and transparent documentation.</p>

        <h2 id="philosophy">Core Engineering Philosophy</h2>
        <ul>
          <li><strong>Privacy by Default:</strong> Disable telemetry uploads, RLZ tracking, and unnecessary background pings at build and runtime levels.</li>
          <li><strong>Clarity Over Clutter:</strong> Keep the browser chrome clean, responsive, and keyboard-friendly.</li>
          <li><strong>Open Documentation:</strong> Every public page, policy, and technical guide on <code>syntax.webguruji.online</code> is freely readable without login.</li>
        </ul>

        <h2 id="ecosystem">HarshGuruJi Ecosystem</h2>
        <p>Syntax Browser integrates with the broader <a href="https://webguruji.online/" target="_blank" rel="noopener">HarshGuruJi (webguruji.online)</a> ecosystem while keeping browsing data strictly local unless you explicitly choose otherwise.</p>
      </div>
    `,
    related: [
      { title: 'Our Mission', href: '/about/mission/', desc: 'Why we are building a cleaner browser.' },
      { title: 'Team & Maintainers', href: '/about/team/', desc: 'Meet the creator and contributors.' },
      { title: 'Brand Guidelines', href: '/about/brand/', desc: 'Official Syntax logos, colors, and naming.' }
    ]
  },
  {
    url: '/about/mission/',
    title: 'Our Mission',
    h1: 'The Syntax Browser Mission',
    description: 'Our mission is to deliver a fast, private, and transparent web browsing experience without mandatory accounts or telemetry.',
    category: 'Company',
    breadcrumbs: [{ label: 'About', href: '/about/' }, { label: 'Mission' }],
    badge: 'Mission',
    intro: 'Reclaiming speed, user agency, and transparency in everyday web browsing.',
    bodyHtml: `
      <div class="prose">
        <h2>Why Another Browser?</h2>
        <p>Modern browsers are powerful, yet many ship with aggressive telemetry, promotional sidebars, crypto/shopping injections, or mandatory cloud accounts. Syntax Browser exists to provide a clean alternative built on proven Chromium standards.</p>
        <h2>Three Commitments</h2>
        <ul>
          <li><strong>No Mandatory Sign-In:</strong> You should never have to create an account just to browse the web or read product documentation.</li>
          <li><strong>Honest Communication:</strong> Features in development are clearly labeled as upcoming or planned—never misrepresented as shipped.</li>
          <li><strong>Respect for System Resources:</strong> Minimal background services and clean defaults for both desktop and developer workflows.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'About Syntax', href: '/about/', desc: 'Project overview and background.' },
      { title: 'Privacy Architecture', href: '/features/privacy/', desc: 'How zero telemetry works.' },
      { title: 'Public Roadmap', href: '/roadmap/', desc: 'Upcoming milestones and phases.' }
    ]
  },
  {
    url: '/about/team/',
    title: 'Team & Maintainers',
    h1: 'Team & Maintainers',
    description: 'Meet the founder and maintainers behind Syntax Browser and the HarshGuruJi web ecosystem.',
    category: 'Company',
    breadcrumbs: [{ label: 'About', href: '/about/' }, { label: 'Team' }],
    badge: 'People',
    intro: 'Syntax Browser is founded and maintained by Harsh Patel (HarshGuruJi), supported by open-source contributors.',
    bodyHtml: `
      <div class="prose">
        <h2>Project Leadership</h2>
        ${cardGrid([
          { icon: '👨‍💻', title: 'Harsh Patel (HarshGuruJi)', badge: 'Founder & Lead Developer', body: 'Creator of the <code>webguruji.online</code> ecosystem and lead architect of Syntax Browser, overseeing branding, web portal engineering, and Chromium customization.' },
          { icon: '🤝', title: 'Open Source Contributors', badge: 'Community', body: 'Developers, testers, and translators who help review patches, test upcoming builds, and improve documentation. See our <a href="/community/contributors/">Contributors page</a>.' }
        ], 2)}
        <h2>Want to Help?</h2>
        <p>Syntax Browser welcomes technical feedback, bug reports, documentation improvements, and translations. Visit the <a href="/developers/contribute/">Contribution Guide</a> to get started.</p>
      </div>
    `,
    related: [
      { title: 'Contribute', href: '/developers/contribute/', desc: 'How to contribute code or docs.' },
      { title: 'Careers', href: '/careers/', desc: 'Collaboration opportunities.' },
      { title: 'Contact Us', href: '/contact/', desc: 'Reach the HarshGuruJi team.' }
    ]
  },
  {
    url: '/about/brand/',
    title: 'Brand & Visual Guidelines',
    h1: 'Syntax Browser Brand Guidelines',
    description: 'Official naming, logo usage, typography, and color palette for Syntax Browser.',
    category: 'Company',
    breadcrumbs: [{ label: 'About', href: '/about/' }, { label: 'Brand' }],
    badge: 'Brand Identity',
    intro: 'Consistent visual and naming standards for referencing Syntax Browser in press, documentation, and integrations.',
    bodyHtml: `
      <div class="prose">
        <h2>Official Naming</h2>
        ${dataTable(['Field', 'Official Value'], [
          ['Full Name', '<strong>Syntax Browser</strong>'],
          ['Short Name', '<strong>Syntax</strong>'],
          ['Publisher', 'HarshGuruJi'],
          ['Bundle / App ID', '<code>com.harshguruji.syntax</code>'],
          ['Official Domain', '<code>https://syntax.webguruji.online/</code>']
        ])}
        <h2>Logo Assets</h2>
        <p>Official raster and vector logos are hosted in <code>/assets/img/</code> (<code>logo.png</code>, <code>logo.svg</code>, and <code>logo-wordmark.svg</code>). Do not distort proportions or alter the mark's geometry.</p>
        <h2>Core Color Tokens</h2>
        <ul>
          <li><strong>Dark Background:</strong> <code>#07090f</code> / Elevated: <code>#0d121f</code></li>
          <li><strong>Primary Accent (Sky):</strong> <code>#38bdf8</code></li>
          <li><strong>Secondary Accent (Indigo):</strong> <code>#818cf8</code></li>
          <li><strong>Highlight Cyan:</strong> <code>#22d3ee</code></li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Media Kit', href: '/press/media-kit/', desc: 'Downloadable brand assets for press.' },
      { title: 'Press Center', href: '/press/', desc: 'Official announcements and coverage.' },
      { title: 'Policies', href: '/policies/', desc: 'Licensing and trademark usage.' }
    ]
  },
  {
    url: '/contact/',
    title: 'Contact Syntax Browser',
    h1: 'Contact Us',
    description: 'Get in touch with the Syntax Browser and HarshGuruJi team for general inquiries, partnerships, or support.',
    category: 'Company',
    breadcrumbs: [{ label: 'Contact' }],
    badge: 'Contact',
    intro: 'Have a question about Syntax Browser, partnerships, or press? Use the form below or our official HarshGuruJi contact channels.',
    bodyHtml: `
      <div class="grid grid-2" style="align-items:start;">
        <div>
          ${syntaxForm({
            id: 'contactForm',
            title: 'Send a Message',
            submitLabel: 'Validate & Preview Submission',
            noticeText: 'No backend email service is currently configured on this static GitHub Pages host. Please reach us directly via <a href="https://webguruji.online/contact/" target="_blank" rel="noopener">webguruji.online/contact/</a> or open a discussion on <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">GitHub</a>.',
            fields: [
              { id: 'contactName', label: 'Your Name', type: 'text', required: true, placeholder: 'Harsh Patel' },
              { id: 'contactEmail', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
              { id: 'contactTopic', label: 'Topic', type: 'select', required: true, options: ['General Inquiry', 'Press & Media', 'Partnerships', 'Documentation Feedback'] },
              { id: 'contactMessage', label: 'Message', type: 'textarea', required: true, rows: 5, placeholder: 'How can we help?' }
            ]
          })}
        </div>
        <div class="card">
          <h3>Official Channels</h3>
          <p style="margin-bottom:14px;">For immediate routing, choose the dedicated channel that matches your request:</p>
          <ul style="padding-left:18px;color:var(--text-muted);display:flex;flex-direction:column;gap:8px;">
            <li><strong>Bug Reports:</strong> <a href="/support/report-a-bug/">Bug Reporting Portal</a></li>
            <li><strong>Feature Requests:</strong> <a href="/support/request-a-feature/">Feature Request Form</a></li>
            <li><strong>Security Issues:</strong> <a href="/security/report-vulnerability/">Vulnerability Disclosure</a></li>
            <li><strong>GitHub Repository:</strong> <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">harshguruji01/Syntax</a></li>
            <li><strong>HarshGuruJi Hub:</strong> <a href="https://webguruji.online/contact/" target="_blank" rel="noopener">webguruji.online/contact/</a></li>
          </ul>
        </div>
      </div>
    `,
    related: [
      { title: 'Support Center', href: '/support/', desc: 'Help articles and troubleshooting.' },
      { title: 'Security Center', href: '/security/', desc: 'Report security vulnerabilities.' },
      { title: 'Partnerships', href: '/partners/', desc: 'Collaborate with Syntax Browser.' }
    ]
  },
  {
    url: '/careers/',
    title: 'Careers & Collaboration',
    h1: 'Careers & Collaboration',
    description: 'Explore collaboration opportunities and open-source roles with Syntax Browser by HarshGuruJi.',
    category: 'Company',
    breadcrumbs: [{ label: 'Careers' }],
    badge: 'Opportunities',
    intro: 'Syntax Browser is an independent open-source initiative. While we do not currently have paid full-time openings, we actively welcome collaborators.',
    bodyHtml: `
      <div class="prose">
        ${callout('Current Status', 'No paid full-time positions are currently open. We collaborate with volunteer contributors, testers, and technical writers.')}
        <h2>Areas Where You Can Make an Impact</h2>
        ${cardGrid([
          { icon: '⚙️', title: 'Chromium & C++ Build Engineering', body: 'Help maintain GN build configurations, <code>syntax://</code> UI patches, and platform packaging.' },
          { icon: '🎨', title: 'UI/UX & Web Engineering', body: 'Improve New Tab ergonomics, accessibility, and the <code>syntax.webguruji.online</code> documentation portal.' },
          { icon: '🌍', title: 'Localization & Documentation', body: 'Write clear user guides and translate Syntax Browser interfaces for global users.' }
        ], 3)}
      </div>
    `,
    related: [
      { title: 'Contribute', href: '/developers/contribute/', desc: 'Start contributing on GitHub.' },
      { title: 'Team', href: '/about/team/', desc: 'Meet the project maintainers.' },
      { title: 'Contact', href: '/contact/', desc: 'Send us a collaboration inquiry.' }
    ]
  },
  {
    url: '/press/',
    title: 'Press & Announcements',
    h1: 'Press Center',
    description: 'Official project milestones, announcements, and media resources for Syntax Browser.',
    category: 'Company',
    breadcrumbs: [{ label: 'Press' }],
    badge: 'Press',
    intro: 'Factual background, milestone updates, and media resources for journalists, reviewers, and creators.',
    bodyHtml: `
      <div class="prose">
        <h2>Project Fact Sheet</h2>
        <ul>
          <li><strong>Product:</strong> Syntax Browser (short name: Syntax)</li>
          <li><strong>Developer / Publisher:</strong> HarshGuruJi</li>
          <li><strong>Current Status:</strong> Upcoming (<code>v0.9.0-beta</code> in development)</li>
          <li><strong>Engine:</strong> Chromium-based</li>
          <li><strong>Official Website:</strong> <a href="https://syntax.webguruji.online/">https://syntax.webguruji.online/</a></li>
        </ul>
        <h2>Press Inquiries</h2>
        <p>For interviews, review builds (when available), or brand permissions, please reach out via our <a href="/contact/">Contact page</a> or download assets from the <a href="/press/media-kit/">Media Kit</a>.</p>
      </div>
    `,
    related: [
      { title: 'Media Kit', href: '/press/media-kit/', desc: 'Logos and brand assets.' },
      { title: 'Brand Guidelines', href: '/about/brand/', desc: 'Official naming and color tokens.' },
      { title: 'Release Notes', href: '/release-notes/', desc: 'Version history and milestones.' }
    ]
  },
  {
    url: '/press/media-kit/',
    title: 'Media Kit',
    h1: 'Syntax Browser Media Kit',
    description: 'Official Syntax Browser logos, wordmarks, and brand descriptions for press and editorial use.',
    category: 'Company',
    breadcrumbs: [{ label: 'Press', href: '/press/' }, { label: 'Media Kit' }],
    badge: 'Assets',
    intro: 'Verified visual assets and boilerplate descriptions for editorial coverage of Syntax Browser.',
    bodyHtml: `
      <div class="prose">
        <h2>Available Logo Files</h2>
        ${cardGrid([
          { title: 'Primary Icon (PNG)', body: 'High-resolution Syntax Browser app icon.<br><a href="/assets/img/logo.png" download>Download logo.png →</a>' },
          { title: 'Vector Icon (SVG)', body: 'Scalable vector mark for web & print.<br><a href="/assets/img/logo.svg" download>Download logo.svg →</a>' },
          { title: 'Wordmark (SVG)', body: 'Official Syntax Browser wordmark.<br><a href="/assets/img/logo-wordmark.svg" download>Download logo-wordmark.svg →</a>' }
        ], 3)}
        <h2>Editorial Boilerplate</h2>
        <p><em>"Syntax Browser by HarshGuruJi is an upcoming privacy-first, Chromium-powered web browser engineered for speed, zero background telemetry, and clean developer-grade ergonomics."</em></p>
      </div>
    `,
    related: [
      { title: 'Brand Guidelines', href: '/about/brand/', desc: 'Color palette and usage rules.' },
      { title: 'Press Center', href: '/press/', desc: 'Fact sheet and press contact.' },
      { title: 'About Syntax', href: '/about/', desc: 'Background on HarshGuruJi.' }
    ]
  },
  {
    url: '/accessibility/',
    title: 'Accessibility Statement',
    h1: 'Accessibility Commitment',
    description: 'Learn how Syntax Browser and syntax.webguruji.online support keyboard navigation, screen readers, and inclusive design.',
    category: 'Company',
    breadcrumbs: [{ label: 'Accessibility' }],
    badge: 'Inclusive Design',
    intro: 'We are committed to making both Syntax Browser and our official website accessible to everyone.',
    bodyHtml: `
      <div class="prose">
        <h2>Website Accessibility Features</h2>
        <ul>
          <li><strong>Semantic Landmarks:</strong> Proper <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, and <code>&lt;footer&gt;</code> regions with a skip-to-content link.</li>
          <li><strong>Keyboard Navigation:</strong> Full Tab/Shift+Tab traversal, Escape to close modals/drawers, and visible <code>:focus-visible</code> outlines.</li>
          <li><strong>Theme &amp; Contrast:</strong> High-contrast dark and light themes tested for readability.</li>
          <li><strong>Reduced Motion:</strong> Respects <code>prefers-reduced-motion: reduce</code> across animations and transitions.</li>
        </ul>
        <h2>Report an Accessibility Issue</h2>
        <p>If you encounter any accessibility barrier on this website or in Syntax Browser documentation, please report it via our <a href="/contact/">Contact page</a> or <a href="/support/report-a-bug/">Bug Report portal</a>.</p>
      </div>
    `,
    related: [
      { title: 'Browser Accessibility Guide', href: '/docs/accessibility/', desc: 'Accessibility features in Syntax.' },
      { title: 'Keyboard Shortcuts', href: '/docs/keyboard-shortcuts/', desc: 'Navigate without a mouse.' },
      { title: 'Support Center', href: '/support/', desc: 'Get help with any issue.' }
    ]
  }
];
