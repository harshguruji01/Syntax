import { callout, cardGrid, codeBlock, dataTable } from '../templates/page-blocks.mjs';

const REL = 'https://github.com/harshguruji01/Syntax/releases/download/v0.9.0-beta';

export const downloadRoutes = [
  {
    url: '/downloads/',
    title: 'Downloads Portal — Syntax Browser',
    h1: 'Download Syntax Browser',
    description: 'Download Syntax Browser v0.9.0-beta for Windows, macOS, Linux, and Android with one click.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads' }],
    badge: 'v0.9.0-beta • Public Beta Live',
    badgeClass: 'badge-active',
    intro: 'Click your platform below to start downloading Syntax Browser v0.9.0-beta immediately. All builds default to Google Search and include Syntax Shield.',
    bodyHtml: `
      <h2 style="margin-top:8px;">Desktop Platforms</h2>
      ${cardGrid([
        { icon: '🪟', title: 'Windows (64-bit)', badge: 'v0.9.0-beta • ZIP', badgeClass: 'badge-active', body: 'Windows 10 / 11 (x64). Extract and run <code>Syntax Browser.exe</code> immediately.', cta: { label: 'Download for Windows', href: `${REL}/syntax-browser-0.9.0-beta-win-x64.zip` } },
        { icon: '🍎', title: 'macOS (Apple Silicon)', badge: 'v0.9.0-beta • ZIP', badgeClass: 'badge-active', body: 'macOS 12+ (Apple Silicon arm64 &amp; Intel x64 builds available).', cta: { label: 'Download for macOS', href: `${REL}/syntax-browser-0.9.0-beta-mac-arm64.zip` } },
        { icon: '🐧', title: 'Linux (x64)', badge: 'v0.9.0-beta • tar.gz', badgeClass: 'badge-active', body: 'Ubuntu, Debian, Fedora &amp; Arch portable <code>.tar.gz</code> archive.', cta: { label: 'Download for Linux', href: `${REL}/syntax-browser-0.9.0-beta-linux-x64.tar.gz` } }
      ], 3)}
      <h2 style="margin-top:40px;">Mobile Platforms</h2>
      ${cardGrid([
        { icon: '🤖', title: 'Android (APK)', badge: 'v0.9.0-beta • APK', badgeClass: 'badge-active', body: 'Lightweight native Android browser with multi-tab switcher, Syntax Shield &amp; Google Search.', cta: { label: 'Download Android APK', href: `${REL}/syntax-browser-0.9.0-beta-android.apk` } },
        { icon: '📱', title: 'iOS', badge: 'Planned', badgeClass: 'badge-planned', body: 'iOS &amp; iPadOS support is on our post-1.0 roadmap.', cta: { label: 'iOS Details', href: '/downloads/ios/' } }
      ], 2)}
      <h2 style="margin-top:40px;">Platform Guides &amp; Verification</h2>
      ${cardGrid([
        { title: 'Windows Guide', body: 'Setup steps &amp; direct Windows download.', cta: { label: 'Windows Page', href: '/downloads/windows/' } },
        { title: 'Android Guide', body: 'APK install steps &amp; permissions.', cta: { label: 'Android Page', href: '/downloads/android/' } },
        { title: 'Checksums &amp; Verify', body: 'SHA-256 verification commands &amp; release sums.', cta: { label: 'Verify Downloads', href: '/downloads/checksums/' } }
      ], 3)}
    `,
    related: [
      { title: 'Installation Guide', href: '/installation/', desc: 'Step-by-step setup instructions.' },
      { title: 'System Requirements', href: '/system-requirements/', desc: 'Check OS and hardware compatibility.' },
      { title: 'Release Notes', href: '/release-notes/', desc: 'What is new in v0.9.0-beta.' }
    ]
  },
  {
    url: '/downloads/windows/',
    title: 'Download Syntax Browser for Windows',
    h1: 'Syntax Browser for Windows',
    description: 'Direct download for Syntax Browser v0.9.0-beta on Windows 10 and Windows 11 (64-bit).',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Windows' }],
    badge: 'v0.9.0-beta • Live Download',
    badgeClass: 'badge-active',
    intro: 'Download the portable Windows 64-bit package, extract, and launch Syntax Browser immediately.',
    cta: { label: 'Download Windows ZIP (v0.9.0-beta)', href: `${REL}/syntax-browser-0.9.0-beta-win-x64.zip` },
    bodyHtml: `
      <div class="prose">
        <h2>Windows Packages</h2>
        ${dataTable(['Package', 'Architecture', 'Supported OS', 'Download'], [
          ['<code>syntax-browser-0.9.0-beta-win-x64.zip</code>', 'x86_64 (64-bit)', 'Windows 10 / 11', `<a href="${REL}/syntax-browser-0.9.0-beta-win-x64.zip" class="btn btn-primary btn-sm">Download ZIP</a>`]
        ])}
        <h2>Quick Setup</h2>
        <ol>
          <li>Click <strong>Download Windows ZIP</strong> above.</li>
          <li>Right-click the downloaded <code>.zip</code> and choose <strong>Extract All</strong>.</li>
          <li>Run <code>Syntax Browser.exe</code> and choose <strong>Set up</strong> when prompted to make Syntax your default browser.</li>
        </ol>
      </div>
    `,
    related: [
      { title: 'All Downloads', href: '/downloads/', desc: 'Other platforms and channels.' },
      { title: 'Checksums', href: '/downloads/checksums/', desc: 'Verify SHA-256 on Windows.' },
      { title: 'System Requirements', href: '/system-requirements/', desc: 'Windows hardware requirements.' }
    ]
  },
  {
    url: '/downloads/macos/',
    title: 'Download Syntax Browser for macOS',
    h1: 'Syntax Browser for macOS',
    description: 'Direct download for Syntax Browser v0.9.0-beta on macOS (Apple Silicon & Intel).',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'macOS' }],
    badge: 'v0.9.0-beta • Live Download',
    badgeClass: 'badge-active',
    intro: 'Download Syntax Browser for Apple Silicon (M-series) or Intel Macs.',
    cta: { label: 'Download macOS Apple Silicon (ZIP)', href: `${REL}/syntax-browser-0.9.0-beta-mac-arm64.zip` },
    secondaryCta: { label: 'Download macOS Intel (x64)', href: `${REL}/syntax-browser-0.9.0-beta-mac-x64.zip` },
    bodyHtml: `
      <div class="prose">
        <h2>macOS Packages</h2>
        ${dataTable(['Package', 'Architecture', 'Minimum OS', 'Download'], [
          ['<code>syntax-browser-0.9.0-beta-mac-arm64.zip</code>', 'Apple Silicon (arm64)', 'macOS 12+', `<a href="${REL}/syntax-browser-0.9.0-beta-mac-arm64.zip" class="btn btn-primary btn-sm">Download arm64</a>`],
          ['<code>syntax-browser-0.9.0-beta-mac-x64.zip</code>', 'Intel (x86_64)', 'macOS 12+', `<a href="${REL}/syntax-browser-0.9.0-beta-mac-x64.zip" class="btn btn-secondary btn-sm">Download x64</a>`]
        ])}
      </div>
    `,
    related: [
      { title: 'All Downloads', href: '/downloads/', desc: 'Other platforms and channels.' },
      { title: 'Installation Guide', href: '/installation/', desc: 'General setup instructions.' },
      { title: 'Checksums', href: '/downloads/checksums/', desc: 'Verify your download.' }
    ]
  },
  {
    url: '/downloads/linux/',
    title: 'Download Syntax Browser for Linux',
    h1: 'Syntax Browser for Linux',
    description: 'Direct download for Syntax Browser v0.9.0-beta on Linux (tar.gz).',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Linux' }],
    badge: 'v0.9.0-beta • Live Download',
    badgeClass: 'badge-active',
    intro: 'Download the portable Linux x64 archive for Ubuntu, Debian, Fedora, and Arch.',
    cta: { label: 'Download Linux tar.gz (v0.9.0-beta)', href: `${REL}/syntax-browser-0.9.0-beta-linux-x64.tar.gz` },
    bodyHtml: `
      <div class="prose">
        <h2>Linux Package</h2>
        ${dataTable(['Package', 'Target Distributions', 'Download'], [
          ['<code>syntax-browser-0.9.0-beta-linux-x64.tar.gz</code>', 'Ubuntu, Debian, Fedora, Arch (x64)', `<a href="${REL}/syntax-browser-0.9.0-beta-linux-x64.tar.gz" class="btn btn-primary btn-sm">Download tar.gz</a>`]
        ])}
        <h2>Extract &amp; Run</h2>
        ${codeBlock('tar -xzf syntax-browser-0.9.0-beta-linux-x64.tar.gz\ncd linux-unpacked\n./syntax-browser', 'bash', 'Linux Terminal')}
      </div>
    `,
    related: [
      { title: 'Checksums', href: '/downloads/checksums/', desc: 'SHA-256 verification guide.' },
      { title: 'Source Code', href: '/source-code/', desc: 'Build from source.' },
      { title: 'System Requirements', href: '/system-requirements/', desc: 'glibc and library requirements.' }
    ]
  },
  {
    url: '/downloads/android/',
    title: 'Download Syntax Browser for Android (APK)',
    h1: 'Syntax Browser for Android',
    description: 'Direct APK download for Syntax Browser v0.9.0-beta on Android.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Android' }],
    badge: 'v0.9.0-beta • Live APK',
    badgeClass: 'badge-active',
    intro: 'Lightweight native Android browser with multi-tab switcher, private tabs, Syntax Shield tracker blocking, and Google Search.',
    cta: { label: 'Download Android APK (v0.9.0-beta)', href: `${REL}/syntax-browser-0.9.0-beta-android.apk` },
    bodyHtml: `
      <div class="prose">
        <h2>Android Package Details</h2>
        ${dataTable(['Field', 'Value'], [
          ['Package ID', '<code>com.harshguruji.syntax</code>'],
          ['Version', '<code>0.9.0-beta</code>'],
          ['Minimum Android', 'Android 7.0 (API 24)+'],
          ['Download', `<a href="${REL}/syntax-browser-0.9.0-beta-android.apk" class="btn btn-primary btn-sm">Download APK</a>`]
        ])}
        <h2>How to Install</h2>
        <ol>
          <li>Tap <strong>Download Android APK</strong> above.</li>
          <li>Open the downloaded <code>.apk</code> file and allow installation from your browser if prompted.</li>
          <li>Launch Syntax Browser and tap <strong>Set up</strong> to make Syntax your default mobile browser.</li>
        </ol>
      </div>
    `,
    related: [
      { title: 'Downloads Portal', href: '/downloads/', desc: 'See all platform downloads.' },
      { title: 'Checksums', href: '/downloads/checksums/', desc: 'Verify APK integrity.' },
      { title: 'FAQ', href: '/docs/faq/', desc: 'Common questions.' }
    ]
  },
  {
    url: '/downloads/ios/',
    title: 'Syntax Browser for iOS (Planned)',
    h1: 'Syntax Browser for iOS',
    description: 'Availability status for Syntax Browser on iPhone and iPad.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'iOS' }],
    badge: 'Planned',
    badgeClass: 'badge-planned',
    intro: 'iOS and iPadOS support is planned on our post-1.0 roadmap.',
    bodyHtml: `
      <div class="prose">
        ${callout('iOS Status', 'There is currently no iOS App Store build of Syntax Browser. Desktop (Windows, macOS, Linux) and Android APK are live in <code>v0.9.0-beta</code>.')}
      </div>
    `,
    related: [
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Download live desktop & Android builds.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Development phases.' },
      { title: 'FAQ', href: '/docs/faq/', desc: 'Platform availability questions.' }
    ]
  },
  {
    url: '/downloads/beta/',
    title: 'Beta Channel — Syntax Browser',
    h1: 'Syntax Browser Beta Builds',
    description: 'Direct downloads for the v0.9.0-beta testing channel across Windows, macOS, Linux, and Android.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Beta' }],
    badge: 'v0.9.0-beta • Live',
    badgeClass: 'badge-active',
    intro: 'Get the latest public beta builds of Syntax Browser across desktop and Android.',
    bodyHtml: `
      <div class="prose">
        ${dataTable(['Platform', 'Format', 'Direct Download'], [
          ['Windows (x64)', '<code>.zip</code>', `<a href="${REL}/syntax-browser-0.9.0-beta-win-x64.zip" class="btn btn-primary btn-sm">Download</a>`],
          ['macOS (arm64)', '<code>.zip</code>', `<a href="${REL}/syntax-browser-0.9.0-beta-mac-arm64.zip" class="btn btn-primary btn-sm">Download</a>`],
          ['Linux (x64)', '<code>.tar.gz</code>', `<a href="${REL}/syntax-browser-0.9.0-beta-linux-x64.tar.gz" class="btn btn-primary btn-sm">Download</a>`],
          ['Android', '<code>.apk</code>', `<a href="${REL}/syntax-browser-0.9.0-beta-android.apk" class="btn btn-primary btn-sm">Download</a>`]
        ])}
      </div>
    `,
    related: [
      { title: 'Nightly Channel', href: '/downloads/nightly/', desc: 'Automated developer builds.' },
      { title: 'Changelog', href: '/changelog/', desc: 'Latest milestone updates.' },
      { title: 'Report a Bug', href: '/support/report-a-bug/', desc: 'Report beta feedback.' }
    ]
  },
  {
    url: '/downloads/nightly/',
    title: 'Nightly Channel — Syntax Browser',
    h1: 'Syntax Browser Nightly Builds',
    description: 'Information about automated Nightly developer builds for Syntax Browser.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Nightly' }],
    badge: 'Automated CI',
    badgeClass: 'badge-planned',
    intro: 'Bleeding-edge builds compiled from the latest development commits.',
    bodyHtml: `
      <div class="prose">
        <p>For most users, we recommend the <a href="/downloads/beta/">v0.9.0-beta channel</a>. Automated CI builds are available via our <a href="https://github.com/harshguruji01/Syntax/actions" target="_blank" rel="noopener">GitHub Actions workflows</a>.</p>
      </div>
    `,
    related: [
      { title: 'Beta Channel', href: '/downloads/beta/', desc: 'Download v0.9.0-beta.' },
      { title: 'Developers', href: '/developers/', desc: 'Build and contribution guides.' },
      { title: 'Source Code', href: '/source-code/', desc: 'Repository information.' }
    ]
  },
  {
    url: '/downloads/older-versions/',
    title: 'Older Versions Archive',
    h1: 'Older Versions Archive',
    description: 'Archive of historical Syntax Browser releases.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Older Versions' }],
    badge: 'Archive',
    intro: 'Previous Syntax Browser releases are archived on GitHub Releases.',
    bodyHtml: `
      <div class="prose">
        <p><code>v0.9.0-beta</code> is our current public beta release. Visit <a href="https://github.com/harshguruji01/Syntax/releases" target="_blank" rel="noopener">GitHub Releases</a> for all tagged versions.</p>
      </div>
    `,
    related: [
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Download v0.9.0-beta.' },
      { title: 'Release Notes', href: '/release-notes/', desc: 'Release history.' },
      { title: 'Security Center', href: '/security/', desc: 'Security update policy.' }
    ]
  },
  {
    url: '/downloads/checksums/',
    title: 'Checksums & Download Verification',
    h1: 'Verify Your Download (SHA-256)',
    description: 'Verify Syntax Browser v0.9.0-beta downloads against official SHA256SUMS.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Downloads', href: '/downloads/' }, { label: 'Checksums' }],
    badge: 'SHA-256 Verification',
    intro: 'Verify cryptographic SHA-256 hashes before running any downloaded package.',
    cta: { label: 'Download SHA256SUMS.txt', href: `${REL}/SHA256SUMS.txt` },
    bodyHtml: `
      <div class="prose">
        <h2>Release Checksums File</h2>
        <p>Each release publishes a complete <a href="${REL}/SHA256SUMS.txt">SHA256SUMS.txt</a> manifest alongside the binaries.</p>
        <h2>How to Verify on Windows (PowerShell)</h2>
        ${codeBlock('Get-FileHash .\\syntax-browser-0.9.0-beta-win-x64.zip -Algorithm SHA256', 'powershell', 'Windows PowerShell')}
        <h2>How to Verify on macOS &amp; Linux</h2>
        ${codeBlock('shasum -a 256 syntax-browser-0.9.0-beta-mac-arm64.zip\nsha256sum syntax-browser-0.9.0-beta-linux-x64.tar.gz', 'bash', 'macOS / Linux Terminal')}
      </div>
    `,
    related: [
      { title: 'Security Center', href: '/security/', desc: 'Our security architecture.' },
      { title: 'Windows Downloads', href: '/downloads/windows/', desc: 'Windows download.' },
      { title: 'Linux Downloads', href: '/downloads/linux/', desc: 'Linux download.' }
    ]
  },
  {
    url: '/installation/',
    title: 'Installation Overview',
    h1: 'Installing Syntax Browser',
    description: 'Step-by-step setup instructions for Syntax Browser on Windows, macOS, Linux, and Android.',
    category: 'Downloads',
    breadcrumbs: [{ label: 'Installation' }],
    badge: 'Setup Guide',
    intro: 'Install Syntax Browser in under a minute on desktop or Android.',
    bodyHtml: `
      <div class="prose">
        <h2>Installation Steps</h2>
        <ol>
          <li>Download the package for your OS from the <a href="/downloads/">Downloads Portal</a>.</li>
          <li>Optionally verify the file using <a href="/downloads/checksums/">SHA256SUMS.txt</a>.</li>
          <li>Extract/install and choose <strong>Set up</strong> when prompted to make Syntax your default browser.</li>
        </ol>
        <p>Read platform-specific instructions in <a href="/docs/installation/">Installation Documentation</a>.</p>
      </div>
    `,
    related: [
      { title: 'Docs: Installation', href: '/docs/installation/', desc: 'Platform-specific install steps.' },
      { title: 'Docs: First Run', href: '/docs/first-run/', desc: 'Configuring Syntax on first launch.' },
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Download v0.9.0-beta.' }
    ]
  }
];
