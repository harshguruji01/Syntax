import { callout, cardGrid, dataTable, syntaxForm } from '../templates/page-blocks.mjs';

export const supportRoutes = [
  {
    url: '/services/',
    title: 'Services Overview — Syntax Browser',
    h1: 'Syntax Browser Services',
    description: 'Overview of online services supporting Syntax Browser, including web portal, update manifest, and documentation.',
    category: 'Support',
    breadcrumbs: [{ label: 'Services' }],
    badge: 'Services',
    intro: 'Syntax Browser is designed to work offline and locally, supported by lightweight public web services.',
    bodyHtml: `
      ${cardGrid([
        { icon: '🌐', title: 'Official Web Portal', badge: 'Operational', badgeClass: 'badge-active', body: 'Public documentation, downloads portal, and legal resources at <code>syntax.webguruji.online</code>.' },
        { icon: '🔄', title: 'Update Manifest (version.json)', badge: 'Operational', badgeClass: 'badge-active', body: 'Lightweight JSON endpoint at <a href="/version.json">/version.json</a> for version checks.' },
        { icon: '☁️', title: 'Cloud Sync Service', badge: 'Planned', badgeClass: 'badge-planned', body: 'Optional encrypted sync is planned for a future release and is not currently active.' }
      ], 3)}
    `,
    related: [
      { title: 'Service Status', href: '/services/status/', desc: 'Check live service availability.' },
      { title: 'Support Center', href: '/support/', desc: 'Get help with Syntax.' },
      { title: 'Privacy Policy', href: '/policies/privacy/', desc: 'How services handle data.' }
    ]
  },
  {
    url: '/services/status/',
    title: 'Service Status',
    h1: 'Syntax Services Status',
    description: 'Current operational status of Syntax Browser web portal, update manifest, and planned services.',
    category: 'Support',
    breadcrumbs: [{ label: 'Services', href: '/services/' }, { label: 'Status' }],
    badge: 'System Status',
    intro: 'Transparent operational status of Syntax Browser infrastructure.',
    bodyHtml: `
      <div class="prose">
        ${dataTable(['Service', 'Status', 'Notes'], [
          ['Website &amp; Docs (<code>syntax.webguruji.online</code>)', '<span class="badge badge-active">Operational</span>', 'Public documentation &amp; web portal online'],
          ['Version Manifest (<code>/version.json</code>)', '<span class="badge badge-active">Operational</span>', 'Reports <code>status: upcoming</code> (<code>0.9.0-beta</code>)'],
          ['Binary Downloads CDN', '<span class="badge badge-coming">Preparing</span>', 'Awaiting <code>v0.9.0-beta</code> build publication'],
          ['Optional Sync Backend', '<span class="badge badge-planned">Not Deployed</span>', 'Planned for post-1.0 milestone']
        ])}
      </div>
    `,
    related: [
      { title: 'Services Overview', href: '/services/', desc: 'List of Syntax services.' },
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Platform build status.' },
      { title: 'Troubleshooting', href: '/docs/troubleshooting/', desc: 'Resolve connection issues.' }
    ]
  },
  {
    url: '/support/',
    title: 'Support Center — Syntax Browser',
    h1: 'Syntax Support Center',
    description: 'Get help with Syntax Browser: help center, troubleshooting, bug reports, feature requests, and contact.',
    category: 'Support',
    breadcrumbs: [{ label: 'Support' }],
    badge: 'Support',
    intro: 'Find answers in our documentation or reach out with bug reports and feature ideas.',
    bodyHtml: `
      ${cardGrid([
        { icon: '📖', title: 'Help Center', body: 'Browse guides, installation help, and FAQs.', cta: { label: 'Open Help Center', href: '/support/help-center/' } },
        { icon: '🐛', title: 'Report a Bug', body: 'Submit reproducible bug details or crash observations.', cta: { label: 'Report a Bug', href: '/support/report-a-bug/' } },
        { icon: '💡', title: 'Request a Feature', body: 'Suggest improvements for Syntax Browser.', cta: { label: 'Request Feature', href: '/support/request-a-feature/' } },
        { icon: '✉️', title: 'Contact Support', body: 'Direct support inquiry form &amp; official links.', cta: { label: 'Contact Support', href: '/support/contact/' } },
        { icon: '🛡️', title: 'Security Center', body: 'Learn about sandboxing and security updates.', cta: { label: 'Security Center', href: '/security/' } },
        { icon: '🔐', title: 'Report Vulnerability', body: 'Responsible disclosure for security researchers.', cta: { label: 'Report Issue', href: '/security/report-vulnerability/' } }
      ], 3)}
    `,
    related: [
      { title: 'Documentation', href: '/docs/', desc: 'Full user documentation.' },
      { title: 'FAQ', href: '/docs/faq/', desc: 'Common questions answered.' },
      { title: 'Troubleshooting', href: '/docs/troubleshooting/', desc: 'Fix common issues.' }
    ]
  },
  {
    url: '/support/help-center/',
    title: 'Help Center',
    h1: 'Syntax Help Center',
    description: 'Self-service guides, FAQs, and troubleshooting resources for Syntax Browser.',
    category: 'Support',
    breadcrumbs: [{ label: 'Support', href: '/support/' }, { label: 'Help Center' }],
    badge: 'Help Center',
    intro: 'Everything in the Help Center is free and publicly accessible without signing in.',
    bodyHtml: `
      <div class="prose">
        <h2>Popular Help Topics</h2>
        <ul>
          <li><a href="/docs/installation/">Installing Syntax Browser</a> — Windows, macOS, and Linux setup.</li>
          <li><a href="/docs/privacy/">Configuring Privacy &amp; Cookies</a> — Managing site exceptions.</li>
          <li><a href="/docs/extensions/">Managing Extensions</a> — Installing and debugging Manifest V3 add-ons.</li>
          <li><a href="/docs/troubleshooting/">Troubleshooting</a> — Fixing site compatibility or GPU issues.</li>
          <li><a href="/docs/faq/">Frequently Asked Questions</a> — Release status and general info.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Docs Overview', href: '/docs/', desc: 'Browse all 19 documentation guides.' },
      { title: 'Report a Bug', href: '/support/report-a-bug/', desc: 'Didn’t find a fix? Report it.' },
      { title: 'Search', href: '/search/', desc: 'Search across all 96 pages.' }
    ]
  },
  {
    url: '/support/report-a-bug/',
    title: 'Report a Bug',
    h1: 'Report a Bug',
    description: 'Submit a bug report for Syntax Browser or the syntax.webguruji.online website.',
    category: 'Support',
    breadcrumbs: [{ label: 'Support', href: '/support/' }, { label: 'Report a Bug' }],
    badge: 'Bug Report',
    intro: 'Help us improve Syntax Browser by providing clear reproduction steps.',
    bodyHtml: `
      ${syntaxForm({
        id: 'bugReportForm',
        title: 'Bug Report Form',
        submitLabel: 'Validate Bug Report',
        noticeText: 'The automated ticket service is currently pending configuration. Please submit your bug report directly on <a href="https://github.com/harshguruji01/Syntax/issues" target="_blank" rel="noopener">GitHub Issues (harshguruji01/Syntax)</a>.',
        fields: [
          { id: 'bugTitle', label: 'Summary / Title', type: 'text', required: true, placeholder: 'Short description of the bug' },
          { id: 'bugPlatform', label: 'Platform', type: 'select', required: true, options: ['Website (syntax.webguruji.online)', 'Windows', 'macOS', 'Linux', 'Other'] },
          { id: 'bugSteps', label: 'Steps to Reproduce & Expected Behavior', type: 'textarea', required: true, rows: 5, placeholder: '1. Go to...\n2. Click...\n3. Expected vs Actual result...' }
        ]
      })}
    `,
    related: [
      { title: 'Troubleshooting', href: '/docs/troubleshooting/', desc: 'Check known workarounds first.' },
      { title: 'Report Vulnerability', href: '/security/report-vulnerability/', desc: 'For security-sensitive bugs.' },
      { title: 'Support Center', href: '/support/', desc: 'Return to Support Home.' }
    ]
  },
  {
    url: '/support/request-a-feature/',
    title: 'Request a Feature',
    h1: 'Request a Feature',
    description: 'Propose new features, UI improvements, or developer tools for Syntax Browser.',
    category: 'Support',
    breadcrumbs: [{ label: 'Support', href: '/support/' }, { label: 'Request a Feature' }],
    badge: 'Feature Request',
    intro: 'Share ideas that make Syntax Browser faster, cleaner, or more private.',
    bodyHtml: `
      ${syntaxForm({
        id: 'featureRequestForm',
        title: 'Feature Proposal',
        submitLabel: 'Validate Proposal',
        noticeText: 'The automated proposal service is currently pending configuration. Please post feature proposals on <a href="https://github.com/harshguruji01/Syntax/issues" target="_blank" rel="noopener">GitHub (harshguruji01/Syntax)</a>.',
        fields: [
          { id: 'featTitle', label: 'Feature Title', type: 'text', required: true, placeholder: 'Concise name for your idea' },
          { id: 'featArea', label: 'Area', type: 'select', required: true, options: ['Privacy & Security', 'UI & New Tab', 'Developer Tools', 'Documentation', 'Other'] },
          { id: 'featDesc', label: 'Use Case & Details', type: 'textarea', required: true, rows: 5, placeholder: 'Explain the problem this solves and how it should work...' }
        ]
      })}
    `,
    related: [
      { title: 'Roadmap', href: '/roadmap/', desc: 'Check already planned features.' },
      { title: 'Discussions', href: '/community/discussions/', desc: 'Discuss ideas with the community.' },
      { title: 'Feedback', href: '/community/feedback/', desc: 'General product feedback.' }
    ]
  },
  {
    url: '/support/contact/',
    title: 'Contact Support',
    h1: 'Contact Support',
    description: 'Reach the Syntax Browser support team for assistance.',
    category: 'Support',
    breadcrumbs: [{ label: 'Support', href: '/support/' }, { label: 'Contact' }],
    badge: 'Support Contact',
    intro: 'Need direct assistance? Send a support inquiry or use our official HarshGuruJi contact page.',
    bodyHtml: `
      ${syntaxForm({
        id: 'supportContactForm',
        title: 'Support Inquiry',
        submitLabel: 'Validate Inquiry',
        noticeText: 'The direct support email service is currently pending configuration. Please contact HarshGuruJi via <a href="https://webguruji.online/contact/" target="_blank" rel="noopener">webguruji.online/contact/</a>.',
        fields: [
          { id: 'supName', label: 'Your Name', type: 'text', required: true, placeholder: 'Your name' },
          { id: 'supEmail', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
          { id: 'supMsg', label: 'How can we help?', type: 'textarea', required: true, rows: 5, placeholder: 'Describe your question or issue...' }
        ]
      })}
    `,
    related: [
      { title: 'Help Center', href: '/support/help-center/', desc: 'Browse self-service guides.' },
      { title: 'General Contact', href: '/contact/', desc: 'Press & partnership inquiries.' },
      { title: 'FAQ', href: '/docs/faq/', desc: 'Quick answers.' }
    ]
  },
  {
    url: '/security/',
    title: 'Security Center — Syntax Browser',
    h1: 'Syntax Browser Security Center',
    description: 'Learn about Syntax Browser sandboxing, Site Isolation, upstream Chromium patching, and responsible vulnerability disclosure.',
    category: 'Support',
    breadcrumbs: [{ label: 'Security' }],
    badge: 'Security',
    intro: 'Defense-in-depth browser security, transparent update policies, and responsible disclosure.',
    bodyHtml: `
      <div class="prose">
        <h2>Browser Security Model</h2>
        <ul>
          <li><strong>Multi-Process Sandboxing:</strong> Renderer processes run with restricted OS privileges.</li>
          <li><strong>Site Isolation:</strong> Cross-site pages are isolated in separate OS processes.</li>
          <li><strong>HTTPS-First:</strong> Upgrades insecure HTTP navigation to HTTPS where supported.</li>
          <li><strong>Upstream Chromium Patching:</strong> Built to track Chromium security fixes closely.</li>
        </ul>
        <h2>Found a Vulnerability?</h2>
        <p>Please do not disclose security issues publicly before they can be reviewed. Use our <a href="/security/report-vulnerability/">Vulnerability Disclosure</a> page.</p>
      </div>
    `,
    related: [
      { title: 'Report Vulnerability', href: '/security/report-vulnerability/', desc: 'Responsible disclosure process.' },
      { title: 'Checksums', href: '/downloads/checksums/', desc: 'Verify binary integrity.' },
      { title: 'Security Features', href: '/features/security/', desc: 'Detailed security capabilities.' }
    ]
  },
  {
    url: '/security/report-vulnerability/',
    title: 'Report a Security Vulnerability',
    h1: 'Responsible Vulnerability Disclosure',
    description: 'How to responsibly report security vulnerabilities in Syntax Browser or syntax.webguruji.online.',
    category: 'Support',
    breadcrumbs: [{ label: 'Security', href: '/security/' }, { label: 'Report Vulnerability' }],
    badge: 'Security Disclosure',
    intro: 'We appreciate responsible security research and coordinated disclosure.',
    bodyHtml: `
      <div class="prose">
        ${callout('Disclosure Guidelines', 'Please avoid automated destructive scanning, DoS testing, or accessing data that does not belong to you. Give us reasonable time to investigate and patch before public disclosure.')}
      </div>
      ${syntaxForm({
        id: 'vulnForm',
        title: 'Vulnerability Report Preview',
        submitLabel: 'Validate Report',
        noticeText: 'The encrypted intake service is currently pending configuration. Please report security issues privately via <a href="https://github.com/harshguruji01/Syntax/security/advisories" target="_blank" rel="noopener">GitHub Security Advisories</a> or <a href="https://webguruji.online/contact/" target="_blank" rel="noopener">webguruji.online/contact/</a>.',
        fields: [
          { id: 'vulnTarget', label: 'Affected Component', type: 'select', required: true, options: ['Syntax Browser Binary / Chromium', 'Website (syntax.webguruji.online)', 'Other'] },
          { id: 'vulnEmail', label: 'Reporter Email', type: 'email', required: true, placeholder: 'researcher@example.com' },
          { id: 'vulnDetails', label: 'Technical Description & PoC', type: 'textarea', required: true, rows: 6, placeholder: 'Impact, affected URL/component, and reproduction steps...' }
        ]
      })}
    `,
    related: [
      { title: 'Security Center', href: '/security/', desc: 'Security architecture overview.' },
      { title: 'Transparency Report', href: '/policies/transparency/', desc: 'Public transparency commitments.' },
      { title: 'Bug Reporting', href: '/support/report-a-bug/', desc: 'For non-security bugs.' }
    ]
  }
];
