import { callout, cardGrid, codeBlock, dataTable } from '../templates/page-blocks.mjs';

export const downloadRoutes = [
  {
    url: '/downloads/',
    title: 'Downloads Portal — Syntax Browser',
    h1: 'Download Syntax Browser',
    description: 'Official Syntax Browser downloads portal for Windows, macOS, Linux, Android, and iOS. Check build status, channels, and SHA-256 verification.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads' }],
    badge: 'Status: Upcoming (v0.9.0-beta in preparation)',
    badgeClass: 'badge-upcoming',
    intro: 'Syntax Browser is currently in active development. Compiled installers will be published here and in our GitHub Releases once v0.9.0-beta builds are signed and verified.',
    bodyHtml: `
      ${callout('Build Availability Notice', 'Per <a href="/version.json">version.json</a>, Syntax Browser status is <strong>upcoming</strong> (target: <code>0.9.0-beta</code>). No binary installers are hosted yet—never download unofficial builds from third-party mirrors.')}
      <h2 style="margin-top:32px;">Desktop Platforms</h2>
      ${cardGrid([
        { icon: '🪟', title: 'Windows', badge: 'Coming Soon • v0.9.0-beta', badgeClass: 'badge-coming', body: 'Windows 10 / 11 (x64 &amp; ARM64). Target formats: <code>syntax.exe</code> installer and portable ZIP.', cta: { label: 'Windows Details', href: '/downloads/windows/' } },
        { icon: '🍎', title: 'macOS', badge: 'Coming Soon • Planned', badgeClass: 'badge-planned', body: 'macOS 12+ (Apple Silicon &amp; Intel). Target format: Universal <code>Syntax Browser.app</code> DMG.', cta: { label: 'macOS Details', href: '/downloads/macos/' } },
        { icon: '🐧', title: 'Linux', badge: 'Coming Soon • v0.9.0-beta', badgeClass: 'badge-coming', body: 'Ubuntu, Debian, Fedora &amp; Arch. Target formats: <code>.deb</code> package and <code>.AppImage</code>.', cta: { label: 'Linux Details', href: '/downloads/linux/' } }
      ], 3)}
      <h2 style="margin-top:40px;">Mobile Platforms</h2>
      ${cardGrid([
        { icon: '🤖', title: 'Android', badge: 'Not Yet Available', badgeClass: 'badge-planned', body: 'Mobile Android build is planned after desktop 1.0 stabilization.', cta: { label: 'Android Status', href: '/downloads/android/' } },
        { icon: '📱', title: 'iOS', badge: 'Not Yet Available', badgeClass: 'badge-planned', body: 'iOS build is planned for future evaluation.', cta: { label: 'iOS Status', href: '/downloads/ios/' } }
      ], 2)}
      <h2 style="margin-top:40px;">Release Channels &amp; Verification</h2>
      ${cardGrid([
        { title: 'Beta Builds', body: 'Preview upcoming <code>v0.9.0-beta</code> milestones before stable 1.0.', cta: { label: 'Beta Channel', href: '/downloads/beta/' } },
        { title: 'Nightly Builds', body: 'Automated bleeding-edge builds (planned).', cta: { label: 'Nightly Channel', href: '/downloads/nightly/' } },
        { title: 'Checksums &amp; Verification', body: 'Verify SHA-256 hashes before running any installer.', cta: { label: 'Verify Downloads', href: '/downloads/checksums/' } }
      ], 3)}
    `,
    related: [
      { title: 'Installation Guide', href: '/installation/', desc: 'Step-by-step setup instructions.' },
      { title: 'System Requirements', href: '/system-requirements/', desc: 'Check OS and hardware compatibility.' },
      { title: 'Release Notes', href: '/release-notes/', desc: 'Track release announcements.' }
    ]
  },
  {
    url: '/downloads/windows/',
    title: 'Download Syntax Browser for Windows',
    h1: 'Syntax Browser for Windows',
    description: 'Upcoming Windows 10 and Windows 11 (x64 & ARM64) builds for Syntax Browser.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Windows' }],
    badge: 'Coming Soon • Target v0.9.0-beta',
    badgeClass: 'badge-coming',
    intro: 'Native 64-bit Windows builds (installer & portable archive) are currently in preparation.',
    bodyHtml: `
      <div class="prose">
        ${callout('Status: Coming Soon', 'No Windows installer is currently published. Check <a href="/changelog/">Changelog</a> or <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">GitHub Releases</a> for the first beta release.')}
        <h2>Target Windows Packages</h2>
        ${dataTable(['Package', 'Architecture', 'Supported OS', 'Status'], [
          ['<code>syntax-setup-x64.exe</code> (Planned)', 'x86_64 (64-bit)', 'Windows 10 / 11', 'Coming Soon'],
          ['<code>syntax-portable-x64.zip</code> (Planned)', 'x86_64 (64-bit)', 'Windows 10 / 11', 'Coming Soon'],
          ['<code>syntax-setup-arm64.exe</code> (Planned)', 'ARM64', 'Windows 11 ARM64', 'Planned']
        ])}
        <h2>Installation Steps (Once Released)</h2>
        <ol>
          <li>Download the official installer from <code>syntax.webguruji.online/downloads/windows/</code>.</li>
          <li>Verify the SHA-256 hash against the <a href="/downloads/checksums/">Checksums page</a>.</li>
          <li>Run <code>syntax.exe</code> and follow the first-run welcome screen.</li>
        </ol>
      </div>
    `,
    related: [
      { title: 'All Downloads', href: '/downloads/', desc: 'Return to main downloads portal.' },
      { title: 'Checksums', href: '/downloads/checksums/', desc: 'How to verify SHA-256 on Windows.' },
      { title: 'System Requirements', href: '/system-requirements/', desc: 'Windows hardware requirements.' }
    ]
  },
  {
    url: '/downloads/macos/',
    title: 'Download Syntax Browser for macOS',
    h1: 'Syntax Browser for macOS',
    description: 'Upcoming macOS Universal DMG builds (Apple Silicon & Intel) for Syntax Browser.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'macOS' }],
    badge: 'Coming Soon • Planned',
    badgeClass: 'badge-planned',
    intro: 'Universal macOS builds supporting Apple Silicon (M-series) and Intel Macs are planned.',
    bodyHtml: `
      <div class="prose">
        ${callout('Status: Coming Soon', 'macOS <code>.dmg</code> packages are not yet available for download.')}
        <h2>Target macOS Specifications</h2>
        <ul>
          <li><strong>Minimum OS:</strong> macOS 12 Monterey or newer</li>
          <li><strong>Architectures:</strong> Universal Binary (arm64 + x86_64)</li>
          <li><strong>Bundle Identifier:</strong> <code>com.harshguruji.syntax</code></li>
          <li><strong>App Name:</strong> <code>Syntax Browser.app</code></li>
        </ul>
      </div>
    `,
    related: [
      { title: 'All Downloads', href: '/downloads/', desc: 'Other platforms and channels.' },
      { title: 'Installation Guide', href: '/installation/', desc: 'General setup instructions.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Platform release timeline.' }
    ]
  },
  {
    url: '/downloads/linux/',
    title: 'Download Syntax Browser for Linux',
    h1: 'Syntax Browser for Linux',
    description: 'Upcoming Linux .deb and AppImage builds for Ubuntu, Debian, Fedora, and Arch.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Linux' }],
    badge: 'Coming Soon • Target v0.9.0-beta',
    badgeClass: 'badge-coming',
    intro: 'Linux builds will be distributed as Debian/Ubuntu packages (<code>.deb</code>) and portable <code>.AppImage</code> binaries.',
    bodyHtml: `
      <div class="prose">
        ${callout('Status: Coming Soon', 'Linux packages are currently in preparation and not yet published.')}
        <h2>Target Linux Packages</h2>
        ${dataTable(['Format', 'Target Distributions', 'Executable', 'Status'], [
          ['<code>.deb</code>', 'Ubuntu, Debian, Linux Mint, Pop!_OS', '<code>syntax-browser</code>', 'Coming Soon'],
          ['<code>.AppImage</code>', 'Fedora, Arch, openSUSE, generic Linux', '<code>Syntax-Browser.AppImage</code>', 'Coming Soon']
        ])}
        <h2>Verification Command Example</h2>
        ${codeBlock('sha256sum syntax-browser-*.deb', 'bash', 'Verify on Linux')}
      </div>
    `,
    related: [
      { title: 'Checksums', href: '/downloads/checksums/', desc: 'SHA-256 verification guide.' },
      { title: 'Source Code', href: '/source-code/', desc: 'Build from source information.' },
      { title: 'System Requirements', href: '/system-requirements/', desc: 'glibc and library requirements.' }
    ]
  },
  {
    url: '/downloads/android/',
    title: 'Syntax Browser for Android (Coming Soon)',
    h1: 'Syntax Browser for Android',
    description: 'Availability status for Syntax Browser on Android devices.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Android' }],
    badge: 'Not Available Yet',
    badgeClass: 'badge-planned',
    intro: 'Android support is planned for a future phase after desktop stabilization.',
    bodyHtml: `
      <div class="prose">
        ${callout('Not Available', 'There is currently <strong>no official Android APK or Play Store release</strong> for Syntax Browser. Beware of any third-party APK claiming to be Syntax Browser.')}
        <h2>Planned Scope</h2>
        <p>Once desktop 1.0 ships, we plan to evaluate an Android build featuring tracker blocking, clean tab management, and zero telemetry.</p>
      </div>
    `,
    related: [
      { title: 'Downloads Portal', href: '/downloads/', desc: 'See all platform statuses.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Track mobile platform plans.' },
      { title: 'Newsletter', href: '/newsletter/', desc: 'Get notified of release updates.' }
    ]
  },
  {
    url: '/downloads/ios/',
    title: 'Syntax Browser for iOS (Coming Soon)',
    h1: 'Syntax Browser for iOS',
    description: 'Availability status for Syntax Browser on iPhone and iPad.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'iOS' }],
    badge: 'Not Available Yet',
    badgeClass: 'badge-planned',
    intro: 'iOS and iPadOS support is not currently available and is tracked as a long-term roadmap item.',
    bodyHtml: `
      <div class="prose">
        ${callout('Not Available', 'There is currently <strong>no iOS App Store or TestFlight build</strong> of Syntax Browser.')}
        <h2>Why Desktop First?</h2>
        <p>Our engineering focus is currently on delivering a rock-solid Chromium-based desktop browser for Windows, Linux, and macOS before expanding to mobile.</p>
      </div>
    `,
    related: [
      { title: 'Downloads Portal', href: '/downloads/', desc: 'View desktop platform plans.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Development phases.' },
      { title: 'FAQ', href: '/docs/faq/', desc: 'Platform availability questions.' }
    ]
  },
  {
    url: '/downloads/beta/',
    title: 'Beta Channel — Syntax Browser',
    h1: 'Syntax Browser Beta Builds',
    description: 'Information about the upcoming v0.9.0-beta testing channel for Syntax Browser.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Beta' }],
    badge: 'Upcoming • v0.9.0-beta',
    badgeClass: 'badge-coming',
    intro: 'The Beta channel will offer early access to Syntax Browser 0.9.0-beta for Windows and Linux testers.',
    bodyHtml: `
      <div class="prose">
        ${callout('Channel Status', 'Beta builds are currently in preparation. Follow <a href="/changelog/">Changelog</a> for the official release date.')}
        <h2>What to Expect in Beta</h2>
        <ul>
          <li>Early testing of <code>syntax://</code> internal pages and New Tab UI.</li>
          <li>Zero-telemetry Chromium configuration verification.</li>
          <li>Community bug reporting via <a href="/support/report-a-bug/">Report a Bug</a>.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Nightly Channel', href: '/downloads/nightly/', desc: 'Automated developer builds.' },
      { title: 'Changelog', href: '/changelog/', desc: 'Latest milestone updates.' },
      { title: 'Report a Bug', href: '/support/report-a-bug/', desc: 'Help test and report issues.' }
    ]
  },
  {
    url: '/downloads/nightly/',
    title: 'Nightly Channel — Syntax Browser',
    h1: 'Syntax Browser Nightly Builds',
    description: 'Information about automated Nightly developer builds for Syntax Browser.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Nightly' }],
    badge: 'Planned',
    badgeClass: 'badge-planned',
    intro: 'Nightly builds will be automated snapshots compiled directly from the latest development branch.',
    bodyHtml: `
      <div class="prose">
        ${callout('Status: Not Active', 'Automated Nightly CI builds are not yet active. Please check back after <code>v0.9.0-beta</code> launches.')}
        <h2>Intended Audience</h2>
        <p>Nightly builds are intended for developers and contributors testing unreleased patches and <code>syntax://flags</code> experiments. They may be unstable and are not recommended for primary browsing.</p>
      </div>
    `,
    related: [
      { title: 'Beta Channel', href: '/downloads/beta/', desc: 'More stable pre-release builds.' },
      { title: 'Developers', href: '/developers/', desc: 'Build and contribution guides.' },
      { title: 'Source Code', href: '/source-code/', desc: 'Repository information.' }
    ]
  },
  {
    url: '/downloads/older-versions/',
    title: 'Older Versions Archive',
    h1: 'Older Versions Archive',
    description: 'Archive of historical Syntax Browser releases and checksums.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Older Versions' }],
    badge: 'Archive',
    intro: 'Once public releases begin, previous versions and their SHA-256 checksums will be archived here for reference.',
    bodyHtml: `
      <div class="prose">
        ${callout('No Prior Releases', 'Because Syntax Browser has not yet shipped its first public binary (<code>v0.9.0-beta</code> is upcoming), there are no older versions archived yet.')}
        <h2>Security Reminder</h2>
        <p>For active browsing, we always recommend running the latest supported release so you receive upstream Chromium security patches.</p>
      </div>
    `,
    related: [
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Current release status.' },
      { title: 'Release Notes', href: '/release-notes/', desc: 'Release history.' },
      { title: 'Security Center', href: '/security/', desc: 'Security update policy.' }
    ]
  },
  {
    url: '/downloads/checksums/',
    title: 'Checksums & Download Verification',
    h1: 'Verify Your Download (SHA-256)',
    description: 'How to verify Syntax Browser installers using official SHA-256 checksums.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Checksums' }],
    badge: 'Verification',
    intro: 'Always verify cryptographic SHA-256 hashes before executing any downloaded browser installer.',
    bodyHtml: `
      <div class="prose">
        ${callout('Checksums Pending Release', 'Official SHA-256 checksums will be published alongside each binary in <code>v0.9.0-beta</code>. No placeholder hashes are listed here.')}
        <h2>How to Verify on Windows (PowerShell)</h2>
        ${codeBlock('Get-FileHash .\\syntax-setup-x64.exe -Algorithm SHA256', 'powershell', 'Windows PowerShell')}
        <h2>How to Verify on macOS &amp; Linux</h2>
        ${codeBlock('shasum -a 256 Syntax-Browser.dmg   # macOS\nsha256sum syntax-browser.deb     # Linux', 'bash', 'macOS / Linux Terminal')}
      </div>
    `,
    related: [
      { title: 'Security Center', href: '/security/', desc: 'Our security architecture.' },
      { title: 'Windows Downloads', href: '/downloads/windows/', desc: 'Windows build status.' },
      { title: 'Linux Downloads', href: '/downloads/linux/', desc: 'Linux build status.' }
    ]
  },
  {
    url: '/installation/',
    title: 'Installation Overview',
    h1: 'Installing Syntax Browser',
    description: 'Overview of system preparation, download verification, and installation steps for Syntax Browser.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Installation' }],
    badge: 'Setup Guide',
    intro: 'Everything you need to know before and during Syntax Browser installation on desktop platforms.',
    bodyHtml: `
      <div class="prose">
        <h2>Before You Install</h2>
        <ol>
          <li>Confirm your OS meets the <a href="/system-requirements/">System Requirements</a>.</li>
          <li>Download only from <a href="/downloads/">syntax.webguruji.online/downloads/</a> or our official GitHub Releases (once live).</li>
          <li>Verify the <a href="/downloads/checksums/">SHA-256 checksum</a>.</li>
        </ol>
        <h2>Detailed Docs</h2>
        <p>Read the full step-by-step <a href="/docs/installation/">Installation Documentation</a> and <a href="/docs/first-run/">First-Run Guide</a>.</p>
      </div>
    `,
    related: [
      { title: 'Docs: Installation', href: '/docs/installation/', desc: 'Platform-specific install steps.' },
      { title: 'Docs: First Run', href: '/docs/first-run/', desc: 'Configuring Syntax on first launch.' },
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Check platform availability.' }
    ]
  }
];
