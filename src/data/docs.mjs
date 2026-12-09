import { callout, codeBlock, dataTable, faqList } from '../templates/page-blocks.mjs';

export const docsRoutes = [
  {
    url: '/docs/',
    title: 'Documentation Center',
    shortTitle: 'Docs Overview',
    docGroup: 'Overview',
    description: 'Official Syntax Browser documentation: getting started, installation, settings, privacy, security, keyboard shortcuts, and troubleshooting.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs' }],
    intro: 'Welcome to the Syntax Browser Documentation Center. Browse guides by category or press Ctrl+K to search.',
    toc: [
      { id: 'getting-started', title: 'Getting Started' },
      { id: 'core-guides', title: 'Core Browser Guides' },
      { id: 'privacy-security', title: 'Privacy & Security' }
    ],
    bodyHtml: `
      <h2 id="getting-started">Getting Started</h2>
      <p>New to Syntax Browser? Start with our <a href="/docs/getting-started/">Getting Started</a> guide, review <a href="/docs/installation/">Installation</a>, and learn what happens on <a href="/docs/first-run/">First Run</a>.</p>
      <h2 id="core-guides">Core Browser Guides</h2>
      <ul>
        <li><a href="/docs/interface/">Interface &amp; Omnibox</a> — Understand tabs, toolbar, and <code>syntax://</code> URLs.</li>
        <li><a href="/docs/tabs-and-windows/">Tabs &amp; Windows</a> — Manage tabs, pinning, and window shortcuts.</li>
        <li><a href="/docs/bookmarks/">Bookmarks</a> — Organize, import, and export bookmarks.</li>
        <li><a href="/docs/download-manager/">Download Manager</a> — Track and verify downloaded files.</li>
        <li><a href="/docs/settings/">Settings</a> &amp; <a href="/docs/profiles/">Profiles</a> — Customize Syntax for work or personal use.</li>
      </ul>
      <h2 id="privacy-security">Privacy, Security &amp; Help</h2>
      <ul>
        <li><a href="/docs/privacy/">Privacy Guide</a> &amp; <a href="/docs/security/">Security Guide</a></li>
        <li><a href="/docs/keyboard-shortcuts/">Keyboard Shortcuts</a> &amp; <a href="/docs/accessibility/">Accessibility</a></li>
        <li><a href="/docs/troubleshooting/">Troubleshooting</a>, <a href="/docs/faq/">FAQ</a>, and <a href="/docs/glossary/">Glossary</a></li>
      </ul>
    `,
    related: [
      { title: 'Getting Started', href: '/docs/getting-started/', desc: 'Begin using Syntax Browser.' },
      { title: 'Developer Portal', href: '/developers/', desc: 'APIs, extensions & source docs.' },
      { title: 'Support Center', href: '/support/', desc: 'Need extra help?' }
    ]
  },
  {
    url: '/docs/getting-started/',
    title: 'Getting Started with Syntax Browser',
    shortTitle: 'Getting Started',
    docGroup: 'Getting Started',
    description: 'Learn the essentials of Syntax Browser, from initial setup to navigating syntax:// internal pages.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Getting Started' }],
    intro: 'A quick orientation to Syntax Browser, its privacy-first defaults, and core navigation.',
    toc: [{ id: 'overview', title: 'What is Syntax?' }, { id: 'next-steps', title: 'Recommended Next Steps' }],
    bodyHtml: `
      <h2 id="overview">What is Syntax Browser?</h2>
      <p>Syntax Browser is a Chromium-powered browser built by HarshGuruJi with telemetry removed and clean internal pages under the <code>syntax://</code> scheme.</p>
      <h2 id="next-steps">Recommended Next Steps</h2>
      <ol>
        <li>Check <a href="/system-requirements/">System Requirements</a> and <a href="/docs/installation/">Installation</a>.</li>
        <li>Review <a href="/docs/first-run/">First Run</a> to see how initial preferences are configured.</li>
        <li>Explore <a href="/docs/privacy/">Privacy Settings</a> and <a href="/docs/keyboard-shortcuts/">Keyboard Shortcuts</a>.</li>
      </ol>
    `
  },
  {
    url: '/docs/installation/',
    title: 'Installation Documentation',
    shortTitle: 'Installation',
    docGroup: 'Getting Started',
    description: 'Platform-specific installation instructions for Syntax Browser on Windows, macOS, and Linux.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Installation' }],
    intro: 'How to prepare your system and install Syntax Browser once public builds are released.',
    toc: [{ id: 'windows', title: 'Windows' }, { id: 'macos', title: 'macOS' }, { id: 'linux', title: 'Linux' }],
    bodyHtml: `
      ${callout('Pre-Release Note', 'Public installers are currently upcoming (<code>v0.9.0-beta</code>). See <a href="/downloads/">Downloads</a> for live availability.')}
      <h2 id="windows">Windows</h2>
      <p>Download the signed installer or portable ZIP from <a href="/downloads/windows/">/downloads/windows/</a>, verify its SHA-256 hash, and launch <code>syntax.exe</code>.</p>
      <h2 id="macos">macOS</h2>
      <p>Open the <code>.dmg</code> image and drag <code>Syntax Browser.app</code> into your Applications folder.</p>
      <h2 id="linux">Linux</h2>
      <p>Install the <code>.deb</code> package via your package manager or grant execute permission to the <code>.AppImage</code>:</p>
      ${codeBlock('chmod +x Syntax-Browser.AppImage\n./Syntax-Browser.AppImage', 'bash', 'Linux AppImage')}
    `
  },
  {
    url: '/docs/first-run/',
    title: 'First-Run Experience',
    shortTitle: 'First Run',
    docGroup: 'Getting Started',
    description: 'What happens when you launch Syntax Browser for the first time.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'First Run' }],
    intro: 'Syntax Browser keeps onboarding fast, optional, and free of mandatory account prompts.',
    toc: [{ id: 'welcome', title: 'Welcome Page' }, { id: 'defaults', title: 'Default Settings' }],
    bodyHtml: `
      <h2 id="welcome">Welcome Page</h2>
      <p>On initial launch, Syntax opens <a href="/welcome/">https://syntax.webguruji.online/welcome/</a> (with an offline fallback) so you can review privacy defaults and quick tips.</p>
      <h2 id="defaults">Default Privacy Settings</h2>
      <ul>
        <li>Third-party cookies blocked by default.</li>
        <li>HTTPS-First upgrade enabled.</li>
        <li>No telemetry or crash upload enabled without your explicit action.</li>
      </ul>
    `
  },
  {
    url: '/docs/interface/',
    title: 'User Interface & Omnibox',
    shortTitle: 'Interface',
    docGroup: 'Using Syntax',
    description: 'Navigate the Syntax Browser toolbar, tab strip, omnibox, and syntax:// internal URLs.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Interface' }],
    intro: 'Understand every element of the Syntax Browser window.',
    toc: [{ id: 'omnibox', title: 'The Omnibox' }, { id: 'newtab', title: 'New Tab Page' }],
    bodyHtml: `
      <h2 id="omnibox">The Omnibox</h2>
      <p>The address bar accepts web URLs, search queries, and internal <code>syntax://</code> commands such as <code>syntax://settings</code>, <code>syntax://flags</code>, and <code>syntax://about</code>.</p>
      <h2 id="newtab">New Tab Page (<code>syntax://newtab</code>)</h2>
      <p>Opening a new tab displays a clean search bar, pinned shortcuts, and your chosen dark or light theme—without unsolicited news feeds.</p>
    `
  },
  {
    url: '/docs/tabs-and-windows/',
    title: 'Tabs & Windows',
    shortTitle: 'Tabs & Windows',
    docGroup: 'Using Syntax',
    description: 'Manage browser tabs, pinned tabs, incognito windows, and session restoration.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Tabs & Windows' }],
    intro: 'Organize multi-tab workflows cleanly without losing focus.',
    toc: [{ id: 'tabs', title: 'Working with Tabs' }, { id: 'private', title: 'Private Windows' }],
    bodyHtml: `
      <h2 id="tabs">Working with Tabs</h2>
      <p>Use <code>Ctrl+T</code> (<code>Cmd+T</code> on macOS) to open a tab, <code>Ctrl+W</code> to close, and <code>Ctrl+Shift+T</code> to reopen the last closed tab. Right-click any tab to pin or mute it.</p>
      <h2 id="private">Private (Incognito) Windows</h2>
      <p>Press <code>Ctrl+Shift+N</code> to open a private window that discards local history, cookies, and site data when closed.</p>
    `
  },
  {
    url: '/docs/bookmarks/',
    title: 'Bookmarks Management',
    shortTitle: 'Bookmarks',
    docGroup: 'Using Syntax',
    description: 'Save, organize, import, and export bookmarks locally in Syntax Browser.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Bookmarks' }],
    intro: 'Keep your favorite sites organized locally in folders and the bookmarks bar.',
    toc: [{ id: 'saving', title: 'Saving Bookmarks' }, { id: 'import-export', title: 'Import & Export' }],
    bodyHtml: `
      <h2 id="saving">Saving &amp; Organizing</h2>
      <p>Press <code>Ctrl+D</code> (<code>Cmd+D</code>) to bookmark the current page, or open <code>syntax://bookmarks</code> to manage folders.</p>
      <h2 id="import-export">Import &amp; Export</h2>
      <p>You can import or export your entire bookmark tree as a standard HTML file directly from <code>syntax://bookmarks</code> without any cloud account.</p>
    `
  },
  {
    url: '/docs/download-manager/',
    title: 'Download Manager',
    shortTitle: 'Download Manager',
    docGroup: 'Using Syntax',
    description: 'Monitor, pause, resume, and verify downloaded files in Syntax Browser.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Download Manager' }],
    intro: 'Manage all downloaded files from <code>syntax://downloads</code>.',
    toc: [{ id: 'managing', title: 'Managing Downloads' }, { id: 'location', title: 'Default Save Location' }],
    bodyHtml: `
      <h2 id="managing">Managing Downloads</h2>
      <p>Press <code>Ctrl+J</code> (or navigate to <code>syntax://downloads</code>) to view active and completed downloads, pause or cancel transfers, and open the containing folder.</p>
      <h2 id="location">Default Save Location</h2>
      <p>Configure your default download folder or enable "Ask where to save each file before downloading" inside <code>syntax://settings</code>.</p>
    `
  },
  {
    url: '/docs/settings/',
    title: 'Browser Settings Reference',
    shortTitle: 'Settings',
    docGroup: 'Configuration',
    description: 'Complete guide to configuring Syntax Browser via syntax://settings.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Settings' }],
    intro: 'Control appearance, search engines, privacy, downloads, and startup behavior in <code>syntax://settings</code>.',
    toc: [{ id: 'appearance', title: 'Appearance & Theme' }, { id: 'search', title: 'Default Search Engine' }],
    bodyHtml: `
      <h2 id="appearance">Appearance &amp; Theme</h2>
      <p>Switch between Dark, Light, or System theme, toggle the bookmarks bar, and customize startup pages.</p>
      <h2 id="search">Default Search Engine</h2>
      <p>Choose your preferred search provider in <code>syntax://settings/search</code>. Syntax never injects hidden affiliate parameters into your searches.</p>
    `
  },
  {
    url: '/docs/profiles/',
    title: 'Browser Profiles',
    shortTitle: 'Profiles',
    docGroup: 'Configuration',
    description: 'Separate work, personal, and development browsing with isolated local profiles.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Profiles' }],
    intro: 'Each Syntax profile maintains its own bookmarks, extensions, cookies, and settings.',
    toc: [{ id: 'creating', title: 'Creating a Profile' }, { id: 'isolation', title: 'Data Isolation' }],
    bodyHtml: `
      <h2 id="creating">Creating &amp; Switching Profiles</h2>
      <p>Click the profile avatar in the toolbar to add a new local profile or switch between existing ones.</p>
      <h2 id="isolation">Data Isolation</h2>
      <p>Cookies, localStorage, extensions, and history are stored in separate profile directories on disk so accounts never leak across contexts.</p>
    `
  },
  {
    url: '/docs/sync/',
    title: 'Sync & Local Backups',
    shortTitle: 'Sync',
    docGroup: 'Configuration',
    description: 'How to back up your Syntax Browser data locally and status of planned optional sync.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Sync' }],
    intro: 'Syntax stores your data locally by default. Optional encrypted sync is a planned future milestone.',
    toc: [{ id: 'backup', title: 'Local Backups' }, { id: 'future', title: 'Future Encrypted Sync' }],
    bodyHtml: `
      ${callout('Sync Status', 'Cloud sync is <strong>not yet implemented</strong>. Use HTML bookmark exports for manual transfers.')}
      <h2 id="backup">Local Backups</h2>
      <p>Export bookmarks via <code>syntax://bookmarks</code> and back up your user profile directory when migrating machines.</p>
      <h2 id="future">Future Encrypted Sync</h2>
      <p>When sync is introduced, it will remain strictly opt-in and end-to-end encrypted.</p>
    `
  },
  {
    url: '/docs/privacy/',
    title: 'Privacy Configuration Guide',
    shortTitle: 'Privacy Guide',
    docGroup: 'Privacy & Security',
    description: 'Step-by-step guide to Syntax Browser privacy controls, cookie blocking, and DNS-over-HTTPS.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Privacy' }],
    intro: 'Fine-tune cookie rules, site permissions, and encrypted DNS in Syntax Browser.',
    toc: [{ id: 'cookies', title: 'Cookie Controls' }, { id: 'doh', title: 'DNS-over-HTTPS' }],
    bodyHtml: `
      <h2 id="cookies">Third-Party Cookie Controls</h2>
      <p>Third-party cookies are blocked by default. If a legacy site breaks, click the lock/shield icon in the omnibox to allow cookies for that site only.</p>
      <h2 id="doh">DNS-over-HTTPS (DoH)</h2>
      <p>Enable Secure DNS in <code>syntax://settings/security</code> to encrypt DNS lookups against eavesdropping on public networks.</p>
    `
  },
  {
    url: '/docs/security/',
    title: 'Security Best Practices',
    shortTitle: 'Security Guide',
    docGroup: 'Privacy & Security',
    description: 'Understand sandboxing, HTTPS-First mode, site permissions, and safe browsing habits in Syntax.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Security' }],
    intro: 'How Syntax protects your sessions and what you can configure for extra hardening.',
    toc: [{ id: 'https', title: 'HTTPS-First Mode' }, { id: 'permissions', title: 'Site Permissions' }],
    bodyHtml: `
      <h2 id="https">HTTPS-First Mode</h2>
      <p>Syntax attempts to upgrade HTTP connections to HTTPS automatically and warns you before loading unencrypted pages.</p>
      <h2 id="permissions">Site Permissions</h2>
      <p>Audit camera, microphone, location, and notification permissions under <code>syntax://settings/content</code>.</p>
    `
  },
  {
    url: '/docs/extensions/',
    title: 'Using Extensions',
    shortTitle: 'Extensions',
    docGroup: 'Configuration',
    description: 'Install, manage, and inspect Chromium Manifest V3 extensions in Syntax Browser.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Extensions' }],
    intro: 'Manage extensions via <code>syntax://extensions</code>.',
    toc: [{ id: 'manage', title: 'Managing Extensions' }, { id: 'devmode', title: 'Developer Mode' }],
    bodyHtml: `
      <h2 id="manage">Managing Extensions</h2>
      <p>Open <code>syntax://extensions</code> to enable, disable, remove, or restrict site access for installed extensions.</p>
      <h2 id="devmode">Developer Mode</h2>
      <p>Toggle Developer Mode in the top-right of <code>syntax://extensions</code> to load unpacked extensions from a local folder.</p>
    `
  },
  {
    url: '/docs/keyboard-shortcuts/',
    title: 'Keyboard Shortcuts',
    shortTitle: 'Keyboard Shortcuts',
    docGroup: 'Reference',
    description: 'Essential keyboard shortcuts for tabs, navigation, bookmarks, and DevTools in Syntax Browser.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Keyboard Shortcuts' }],
    intro: 'Navigate Syntax Browser faster with standard Chromium keyboard bindings.',
    toc: [{ id: 'tabs', title: 'Tabs & Windows' }, { id: 'devtools', title: 'Developer Tools' }],
    bodyHtml: `
      <h2 id="tabs">Tabs &amp; Navigation</h2>
      ${dataTable(['Action', 'Windows / Linux', 'macOS'], [
        ['New Tab', '<code>Ctrl + T</code>', '<code>Cmd + T</code>'],
        ['Close Tab', '<code>Ctrl + W</code>', '<code>Cmd + W</code>'],
        ['Reopen Closed Tab', '<code>Ctrl + Shift + T</code>', '<code>Cmd + Shift + T</code>'],
        ['New Private Window', '<code>Ctrl + Shift + N</code>', '<code>Cmd + Shift + N</code>'],
        ['Focus Address Bar', '<code>Ctrl + L</code>', '<code>Cmd + L</code>'],
        ['Downloads', '<code>Ctrl + J</code>', '<code>Cmd + Shift + J</code>'],
        ['History', '<code>Ctrl + H</code>', '<code>Cmd + Y</code>']
      ])}
      <h2 id="devtools">Developer Tools</h2>
      ${dataTable(['Action', 'Windows / Linux', 'macOS'], [
        ['Open DevTools', '<code>F12</code> or <code>Ctrl + Shift + I</code>', '<code>Cmd + Option + I</code>'],
        ['JavaScript Console', '<code>Ctrl + Shift + J</code>', '<code>Cmd + Option + J</code>'],
        ['View Page Source', '<code>Ctrl + U</code>', '<code>Cmd + Option + U</code>']
      ])}
    `
  },
  {
    url: '/docs/accessibility/',
    title: 'Accessibility in Syntax Browser',
    shortTitle: 'Accessibility',
    docGroup: 'Reference',
    description: 'Built-in accessibility features including keyboard navigation, zoom, caret browsing, and screen-reader support.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Accessibility' }],
    intro: 'Syntax inherits Chromium accessibility APIs for screen readers, high-contrast modes, and keyboard control.',
    toc: [{ id: 'zoom', title: 'Zoom & Contrast' }, { id: 'sr', title: 'Screen Readers' }],
    bodyHtml: `
      <h2 id="zoom">Page Zoom &amp; Text Scaling</h2>
      <p>Use <code>Ctrl + +</code> / <code>Ctrl + -</code> to adjust zoom per site, or set a global default zoom level in <code>syntax://settings/appearance</code>.</p>
      <h2 id="sr">Screen Readers &amp; Caret Browsing</h2>
      <p>Syntax exposes standard accessibility trees to NVDA, JAWS, VoiceOver, and Orca. Press <code>F7</code> to toggle caret browsing.</p>
    `
  },
  {
    url: '/docs/troubleshooting/',
    title: 'Troubleshooting Guide',
    shortTitle: 'Troubleshooting',
    docGroup: 'Support',
    description: 'Diagnose and resolve common issues such as page loading errors, extension conflicts, or display glitches.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Troubleshooting' }],
    intro: 'Quick diagnostic steps for resolving common browser issues.',
    toc: [{ id: 'sites', title: 'Site Compatibility' }, { id: 'gpu', title: 'Graphics & Hardware' }],
    bodyHtml: `
      <h2 id="sites">A Website Fails to Load or Log In</h2>
      <p>Third-party cookie blocking can occasionally affect legacy SSO flows. Test in a Private Window or allow third-party cookies temporarily for that specific site.</p>
      <h2 id="gpu">Display Flickering or GPU Issues</h2>
      <p>Disable hardware acceleration in <code>syntax://settings/system</code> and restart the browser to test software rendering.</p>
    `
  },
  {
    url: '/docs/faq/',
    title: 'Frequently Asked Questions',
    shortTitle: 'FAQ',
    docGroup: 'Support',
    description: 'Answers to common questions about Syntax Browser, release status, privacy, and extensions.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'FAQ' }],
    intro: 'Direct answers to the most frequently asked questions about Syntax Browser.',
    toc: [{ id: 'questions', title: 'Common Questions' }],
    bodyHtml: `
      <h2 id="questions">Common Questions</h2>
      ${faqList([
        { q: 'Is Syntax Browser free to use?', a: 'Yes. Syntax Browser and all public documentation on syntax.webguruji.online are free with no subscription or mandatory login.' },
        { q: 'When will downloads be available?', a: 'Syntax Browser is currently in active development (<code>v0.9.0-beta</code> upcoming). Watch <a href="/downloads/">/downloads/</a> and <a href="/changelog/">/changelog/</a> for release announcements.' },
        { q: 'Does Syntax Browser collect my browsing history?', a: 'No. Background telemetry, UMA metrics, and RLZ tracking are removed. Your browsing data stays local.' },
        { q: 'Can I use Chrome extensions in Syntax?', a: 'Yes, Syntax supports standard Chromium Manifest V3 extensions.' }
      ])}
    `
  },
  {
    url: '/docs/glossary/',
    title: 'Browser Glossary',
    shortTitle: 'Glossary',
    docGroup: 'Reference',
    description: 'Definitions of technical terms used in Syntax Browser documentation.',
    category: 'Docs',
    breadcrumbs: [{ label: 'Docs', href: '/docs/' }, { label: 'Glossary' }],
    intro: 'Key browser, security, and Chromium terminology explained clearly.',
    toc: [{ id: 'terms', title: 'Key Terms' }],
    bodyHtml: `
      <h2 id="terms">Key Terms</h2>
      ${dataTable(['Term', 'Definition'], [
        ['<strong>Chromium</strong>', 'Open-source browser project providing the Blink rendering engine and V8 JavaScript engine.'],
        ['<strong><code>syntax://</code> Scheme</strong>', 'Custom internal URL prefix for Syntax Browser built-in pages (e.g., <code>syntax://settings</code>).'],
        ['<strong>DoH (DNS-over-HTTPS)</strong>', 'Protocol that encrypts DNS queries over HTTPS to prevent eavesdropping.'],
        ['<strong>Site Isolation</strong>', 'Security architecture that keeps different websites in separate OS processes.'],
        ['<strong>SHA-256</strong>', 'Cryptographic hash function used to verify that a downloaded file has not been tampered with.']
      ])}
    `
  }
];
