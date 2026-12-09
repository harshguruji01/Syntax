import { callout, cardGrid, codeBlock, dataTable } from '../templates/page-blocks.mjs';

export const developerRoutes = [
  {
    url: '/developers/',
    title: 'Developer Portal — Syntax Browser',
    h1: 'Syntax Developer Center',
    description: 'Build web apps, Manifest V3 extensions, and open-source contributions for Syntax Browser.',
    category: 'Developers',
    breadcrumbs: [{ label: 'Developers' }],
    badge: 'Developers',
    intro: 'Resources for web developers, extension authors, and Chromium contributors.',
    bodyHtml: `
      ${cardGrid([
        { icon: '📘', title: 'API Documentation', body: 'Supported Web Platform APIs, Manifest V3, and <code>version.json</code> manifest spec.', cta: { label: 'API Docs', href: '/developers/api/' } },
        { icon: '🧩', title: 'Extension Development', body: 'Build, test, and package Chromium-compatible extensions for Syntax.', cta: { label: 'Extensions', href: '/developers/extensions/' } },
        { icon: '🛠️', title: 'Developer Tools', body: 'Chromium DevTools, <code>syntax://flags</code>, and local debugging.', cta: { label: 'DevTools', href: '/developers/tools/' } },
        { icon: '🤝', title: 'Contribute', body: 'Submit patches, bug reports, docs improvements, and translations.', cta: { label: 'Contribute', href: '/developers/contribute/' } },
        { icon: '🔓', title: 'Open Source', body: 'BSD-3-Clause attribution and Chromium upstream compliance.', cta: { label: 'Open Source', href: '/open-source/' } },
        { icon: '💻', title: 'Source Code', body: 'Repository layout, GN build args, and patch workflow.', cta: { label: 'Source Info', href: '/source-code/' } }
      ], 3)}
    `,
    related: [
      { title: 'Release Notes', href: '/release-notes/', desc: 'Track technical release milestones.' },
      { title: 'Changelog', href: '/changelog/', desc: 'Detailed version history.' },
      { title: 'Docs Center', href: '/docs/', desc: 'End-user browser documentation.' }
    ]
  },
  {
    url: '/developers/api/',
    title: 'API Documentation',
    h1: 'API Documentation',
    description: 'Overview of standard Web APIs, extension APIs, and the public version.json update manifest in Syntax Browser.',
    category: 'Developers',
    breadcrumbs: [{ label: 'Developers', href: '/developers/' }, { label: 'API' }],
    badge: 'APIs',
    intro: 'Syntax Browser implements standard Chromium Web Platform APIs and exposes a public JSON update manifest.',
    bodyHtml: `
      <div class="prose">
        ${callout('Scope Notice', 'Syntax Browser does not introduce a proprietary closed SDK. Web apps and extensions target standard W3C/WHATWG Web APIs and Chromium Manifest V3 APIs.')}
        <h2>Available Interfaces</h2>
        <ul>
          <li><strong>Web Platform APIs:</strong> Standard Blink &amp; V8 APIs (Fetch, Service Workers, WebAssembly, WebGPU/WebGL, IndexedDB).</li>
          <li><strong>Extension APIs:</strong> Chromium Manifest V3 (<code>chrome.tabs</code>, <code>chrome.storage</code>, <code>chrome.scripting</code>).</li>
          <li><strong>Update Manifest Endpoint:</strong> Public JSON at <code>https://syntax.webguruji.online/version.json</code>.</li>
        </ul>
        <p>See the <a href="/developers/api/reference/">API Reference</a> for schemas and examples.</p>
      </div>
    `,
    related: [
      { title: 'API Reference', href: '/developers/api/reference/', desc: 'Endpoint & schema details.' },
      { title: 'Extension Development', href: '/developers/extensions/', desc: 'Manifest V3 guide.' },
      { title: 'Developer Tools', href: '/developers/tools/', desc: 'Inspect and debug.' }
    ]
  },
  {
    url: '/developers/api/reference/',
    title: 'API Reference',
    h1: 'API & Manifest Reference',
    description: 'Technical reference for the Syntax Browser version.json manifest and internal syntax:// endpoints.',
    category: 'Developers',
    breadcrumbs: [{ label: 'Developers', href: '/developers/' }, { label: 'API', href: '/developers/api/' }, { label: 'Reference' }],
    badge: 'Reference',
    intro: 'Verified schemas and internal URL mappings used by Syntax Browser.',
    bodyHtml: `
      <div class="prose">
        <h2>Public Update Manifest (<code>/version.json</code>)</h2>
        <p>Syntax Browser checks <code>https://syntax.webguruji.online/version.json</code> for release metadata instead of proprietary update servers:</p>
        ${codeBlock(`{\n  "name": "Syntax Browser",\n  "short_name": "Syntax",\n  "publisher": "HarshGuruJi",\n  "status": "upcoming",\n  "latest_version": "0.9.0-beta",\n  "homepage": "https://syntax.webguruji.online/",\n  "download_url": "https://syntax.webguruji.online/download/",\n  "changelog_url": "https://syntax.webguruji.online/changelog/"\n}`, 'json', 'GET /version.json')}
        <h2>Internal <code>syntax://</code> Scheme Mappings</h2>
        ${dataTable(['URL', 'Role', 'Status'], [
          ['<code>syntax://newtab</code>', 'New Tab Page', 'Planned in Chromium Fork'],
          ['<code>syntax://settings</code>', 'Browser Settings', 'Planned in Chromium Fork'],
          ['<code>syntax://flags</code>', 'Feature Flags', 'Planned in Chromium Fork'],
          ['<code>syntax://about</code>', 'About &amp; Version', 'Planned in Chromium Fork'],
          ['<code>syntax://extensions</code>', 'Extension Manager', 'Planned in Chromium Fork']
        ])}
      </div>
    `,
    related: [
      { title: 'API Overview', href: '/developers/api/', desc: 'Web & Extension API overview.' },
      { title: 'Source Code', href: '/source-code/', desc: 'Chromium scheme constants.' },
      { title: 'Browser Overview', href: '/browser/', desc: 'Product architecture.' }
    ]
  },
  {
    url: '/developers/extensions/',
    title: 'Extension Development',
    h1: 'Developing Extensions for Syntax',
    description: 'Create and test Manifest V3 browser extensions compatible with Syntax Browser.',
    category: 'Developers',
    breadcrumbs: [{ label: 'Developers', href: '/developers/' }, { label: 'Extensions' }],
    badge: 'Manifest V3',
    intro: 'Build extensions once using standard Chromium Manifest V3 APIs and test them locally in Syntax.',
    bodyHtml: `
      <div class="prose">
        <h2>Minimal <code>manifest.json</code> Example</h2>
        ${codeBlock(`{\n  "manifest_version": 3,\n  "name": "Syntax Example Extension",\n  "version": "1.0.0",\n  "description": "Minimal Manifest V3 extension.",\n  "action": {\n    "default_popup": "popup.html"\n  }\n}`, 'json', 'manifest.json')}
        <h2>Testing Unpacked Extensions</h2>
        <ol>
          <li>Open <code>syntax://extensions</code> in Syntax Browser.</li>
          <li>Enable <strong>Developer mode</strong>.</li>
          <li>Click <strong>Load unpacked</strong> and select your extension directory.</li>
        </ol>
      </div>
    `,
    related: [
      { title: 'Extensions User Guide', href: '/docs/extensions/', desc: 'Managing extensions in Syntax.' },
      { title: 'Developer Tools', href: '/developers/tools/', desc: 'Debugging background service workers.' },
      { title: 'Features: Extensions', href: '/features/extensions/', desc: 'Compatibility overview.' }
    ]
  },
  {
    url: '/developers/tools/',
    title: 'Developer Tools',
    h1: 'Syntax Developer Tools',
    description: 'Built-in Chromium DevTools, network inspector, performance profiler, and syntax://flags.',
    category: 'Developers',
    breadcrumbs: [{ label: 'Developers', href: '/developers/' }, { label: 'Tools' }],
    badge: 'DevTools',
    intro: 'Inspect DOM, profile JavaScript, audit accessibility, and debug network requests natively.',
    bodyHtml: `
      <div class="prose">
        <h2>Built-In Capabilities</h2>
        <ul>
          <li><strong>Elements &amp; CSS Grid/Flexbox Inspector</strong> (<code>F12</code>)</li>
          <li><strong>V8 JavaScript Debugger &amp; Memory Profiler</strong></li>
          <li><strong>Network Waterfall &amp; Cookie Inspector</strong></li>
          <li><strong>Experimental Flags:</strong> Configure Chromium &amp; Syntax flags at <code>syntax://flags</code>.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Keyboard Shortcuts', href: '/docs/keyboard-shortcuts/', desc: 'DevTools hotkeys.' },
      { title: 'API Documentation', href: '/developers/api/', desc: 'Web APIs supported.' },
      { title: 'Accessibility Docs', href: '/docs/accessibility/', desc: 'Accessibility tree inspection.' }
    ]
  },
  {
    url: '/developers/contribute/',
    title: 'Contribute to Syntax Browser',
    h1: 'Contributing Guide',
    description: 'How to contribute code, documentation, bug reports, and translations to Syntax Browser.',
    category: 'Developers',
    breadcrumbs: [{ label: 'Developers', href: '/developers/' }, { label: 'Contribute' }],
    badge: 'Contribute',
    intro: 'Every contribution—from fixing a typo in docs to testing Chromium build patches—helps Syntax Browser grow.',
    bodyHtml: `
      <div class="prose">
        <h2>Ways to Contribute</h2>
        <ul>
          <li><strong>Report Bugs:</strong> Share reproducible steps via <a href="/support/report-a-bug/">Bug Reporting</a> or GitHub Issues.</li>
          <li><strong>Improve Documentation:</strong> Suggest clearer guides or corrections for <code>syntax.webguruji.online/docs/</code>.</li>
          <li><strong>Code &amp; Patches:</strong> Fork <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">harshguruji01/Syntax</a> and submit pull requests.</li>
          <li><strong>Translations:</strong> Help localize UI strings—see <a href="/community/translations/">Translations</a>.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Source Code', href: '/source-code/', desc: 'Repository & build configuration.' },
      { title: 'Community Guidelines', href: '/community/guidelines/', desc: 'Code of conduct & expectations.' },
      { title: 'Contributors', href: '/community/contributors/', desc: 'Recognition & attribution.' }
    ]
  },
  {
    url: '/open-source/',
    title: 'Open Source & Licensing',
    h1: 'Open Source Foundation',
    description: 'Syntax Browser open-source licensing, Chromium BSD-3-Clause attribution, and transparency.',
    category: 'Developers',
    breadcrumbs: [{ label: 'Open Source' }],
    badge: 'Open Source',
    intro: 'Syntax Browser is built on open-source software and respects upstream licensing and attribution.',
    bodyHtml: `
      <div class="prose">
        <h2>Chromium &amp; Third-Party Attribution</h2>
        <p>Syntax Browser is derived from the Chromium open-source project (BSD-3-Clause License) and incorporates third-party open-source components such as Blink, V8, BoringSSL, and Skia.</p>
        <p>Full license notices are available in our <a href="/policies/license/">License Agreement</a> and inside the browser at <code>syntax://credits</code>.</p>
      </div>
    `,
    related: [
      { title: 'Source Code', href: '/source-code/', desc: 'Where to inspect the repository.' },
      { title: 'License Policy', href: '/policies/license/', desc: 'BSD-3-Clause & third-party terms.' },
      { title: 'Contribute', href: '/developers/contribute/', desc: 'Join development.' }
    ]
  },
  {
    url: '/source-code/',
    title: 'Source Code & Build Info',
    h1: 'Source Code & Build Architecture',
    description: 'Explore the Syntax Browser GitHub repository, Chromium GN build flags, and overlay structure.',
    category: 'Developers',
    breadcrumbs: [{ label: 'Source Code' }],
    badge: 'Repository',
    intro: 'Official source repository and Chromium customization blueprint.',
    bodyHtml: `
      <div class="prose">
        <h2>Official Repository</h2>
        <p>Source files, web portal code, and Chromium customization blueprints are hosted at <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">https://github.com/harshguruji01/Syntax</a>.</p>
        <h2>Target Release <code>args.gn</code> Configuration</h2>
        ${codeBlock(`is_official_build = true\nis_debug = false\nproprietary_codecs = true\nffmpeg_branding = "Chrome"\nenable_nacl = false`, 'gn', 'args.gn (Target Blueprint)')}
      </div>
    `,
    related: [
      { title: 'Open Source', href: '/open-source/', desc: 'Licensing & upstream credits.' },
      { title: 'Contribute', href: '/developers/contribute/', desc: 'Pull request guidelines.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Build & release phases.' }
    ]
  },
  {
    url: '/release-notes/',
    title: 'Release Notes',
    h1: 'Release Notes',
    description: 'Official release notes for Syntax Browser versions and web portal milestones.',
    category: 'Developers',
    breadcrumbs: [{ label: 'Release Notes' }],
    badge: 'Releases',
    intro: 'Track official version milestones and upcoming beta notes.',
    bodyHtml: `
      <div class="prose">
        <h2>v0.9.0-beta (Upcoming)</h2>
        <p>Initial public beta build in preparation for Windows and Linux, featuring custom <code>syntax://</code> scheme mapping, removed UMA/RLZ telemetry, and <code>version.json</code> update manifest integration.</p>
        <h2>Web Portal Launch (Active)</h2>
        <p>Complete 96-route public portal, documentation center, policy directory, and site-wide search at <code>syntax.webguruji.online</code>.</p>
      </div>
    `,
    related: [
      { title: 'Changelog', href: '/changelog/', desc: 'Granular change timeline.' },
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Platform build status.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Future milestones.' }
    ]
  },
  {
    url: '/changelog/',
    title: 'Changelog — Syntax Browser',
    h1: 'Changelog & Milestones',
    description: 'Chronological changelog of Syntax Browser development, web infrastructure, and upcoming beta releases.',
    category: 'Developers',
    breadcrumbs: [{ label: 'Changelog' }],
    badge: 'Timeline',
    intro: 'Every milestone in the Syntax Browser lifecycle, documented transparently.',
    bodyHtml: `
      <div class="prose">
        ${dataTable(['Version / Milestone', 'Status', 'Highlights'], [
          ['<strong>Phase 1 — Official Web Portal</strong>', '<span class="badge badge-active">Active</span>', '96 public routes, Documentation Center, Search, XML/HTML Sitemaps, and legal policies live on <code>syntax.webguruji.online</code>.'],
          ['<strong>v0.9.0-beta</strong>', '<span class="badge badge-coming">Upcoming</span>', 'First public desktop beta builds (Windows &amp; Linux), custom <code>syntax://</code> internals, and SHA-256 checksums.'],
          ['<strong>v1.0.0 Stable</strong>', '<span class="badge badge-planned">Planned</span>', 'Cross-platform stable release with automated <code>version.json</code> update checks.']
        ])}
      </div>
    `,
    related: [
      { title: 'Release Notes', href: '/release-notes/', desc: 'Detailed release summaries.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Long-term product roadmap.' },
      { title: 'Downloads', href: '/downloads/', desc: 'Check platform availability.' }
    ]
  }
];
