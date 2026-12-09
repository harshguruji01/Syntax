import { callout, cardGrid, dataTable, syntaxForm } from '../templates/page-blocks.mjs';

export const communityRoutes = [
  {
    url: '/community/',
    title: 'Syntax Browser Community',
    h1: 'Community Hub',
    description: 'Join the Syntax Browser community: discussions, guidelines, events, showcase, translations, and public roadmap.',
    category: 'Community',
    breadcrumbs: [{ label: 'Community' }],
    badge: 'Community',
    intro: 'Public, open, and welcoming—read discussions, follow our roadmap, and help shape Syntax Browser.',
    bodyHtml: `
      ${cardGrid([
        { icon: '📜', title: 'Community Guidelines', body: 'Standards for respectful, constructive participation.', cta: { label: 'Read Guidelines', href: '/community/guidelines/' } },
        { icon: '💬', title: 'Discussions', body: 'Open topics, feature proposals, and engineering RFCs.', cta: { label: 'Discussions', href: '/community/discussions/' } },
        { icon: '🏛️', title: 'Forum', body: 'Structured Q&amp;A and community help.', cta: { label: 'Forum Info', href: '/community/forum/' } },
        { icon: '📅', title: 'Events', body: 'Community calls, testing sprints, and release streams.', cta: { label: 'Events', href: '/community/events/' } },
        { icon: '✨', title: 'Showcase', body: 'Community themes, extensions, and setups (coming as users adopt beta).', cta: { label: 'Showcase', href: '/community/showcase/' } },
        { icon: '🌍', title: 'Translations', body: 'Help localize Syntax Browser into more languages.', cta: { label: 'Translations', href: '/community/translations/' } }
      ], 3)}
    `,
    related: [
      { title: 'Public Roadmap', href: '/roadmap/', desc: 'See upcoming milestones.' },
      { title: 'Feedback', href: '/community/feedback/', desc: 'Share your thoughts.' },
      { title: 'Contribute', href: '/developers/contribute/', desc: 'Code & docs contributions.' }
    ]
  },
  {
    url: '/community/guidelines/',
    title: 'Community Guidelines',
    h1: 'Community Guidelines & Code of Conduct',
    description: 'Expected behavior and moderation standards across all Syntax Browser community spaces.',
    category: 'Community',
    breadcrumbs: [{ label: 'Community', href: '/community/' }, { label: 'Guidelines' }],
    badge: 'Code of Conduct',
    intro: 'We are committed to a welcoming, harassment-free experience for everyone.',
    bodyHtml: `
      <div class="prose">
        <h2>Our Standards</h2>
        <ul>
          <li>Be respectful, patient, and constructive in technical feedback.</li>
          <li>Do not post spam, malicious links, or unverified binary downloads.</li>
          <li>Respect privacy—never share personal information of others without consent.</li>
          <li>Report security vulnerabilities privately via <a href="/security/report-vulnerability/">Security Disclosure</a> rather than public threads.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Community Hub', href: '/community/', desc: 'Explore community spaces.' },
      { title: 'Acceptable Use', href: '/policies/acceptable-use/', desc: 'Platform usage policy.' },
      { title: 'Security Center', href: '/security/', desc: 'Report security issues safely.' }
    ]
  },
  {
    url: '/community/discussions/',
    title: 'Public Discussions',
    h1: 'Community Discussions',
    description: 'Participate in public Syntax Browser discussions, architecture RFCs, and release feedback.',
    category: 'Community',
    breadcrumbs: [{ label: 'Community', href: '/community/' }, { label: 'Discussions' }],
    badge: 'Discussions',
    intro: 'All public discussions are readable without creating an account on this site.',
    bodyHtml: `
      <div class="prose">
        ${callout('Where Discussions Live', 'Public repository discussions and issue threads are hosted on <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">GitHub (harshguruji01/Syntax)</a>. Reading is completely public; posting requires a free GitHub account.')}
        <h2>Active Discussion Topics</h2>
        <ul>
          <li><code>v0.9.0-beta</code> desktop testing priorities (Windows &amp; Linux).</li>
          <li><code>syntax://newtab</code> customization options and keyboard-first shortcuts.</li>
          <li>Documentation clarity and missing guides.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Community Forum', href: '/community/forum/', desc: 'Q&A and troubleshooting threads.' },
      { title: 'Request a Feature', href: '/support/request-a-feature/', desc: 'Propose a new capability.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Current development priorities.' }
    ]
  },
  {
    url: '/community/forum/',
    title: 'Community Forum',
    h1: 'Syntax Browser Forum',
    description: 'Information about community Q&A, peer support, and forum channels for Syntax Browser.',
    category: 'Community',
    breadcrumbs: [{ label: 'Community', href: '/community/' }, { label: 'Forum' }],
    badge: 'Forum',
    intro: 'Get help from maintainers and fellow users, or browse answered questions.',
    bodyHtml: `
      <div class="prose">
        ${callout('Forum Status', 'A dedicated self-hosted web forum is not currently running on this static site. Community Q&amp;A is coordinated through <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">GitHub Discussions</a> and the HarshGuruJi Discord.')}
        <h2>Before Asking a Question</h2>
        <p>Check our <a href="/docs/faq/">FAQ</a> and <a href="/docs/troubleshooting/">Troubleshooting Guide</a>—many common setup questions are already answered there.</p>
      </div>
    `,
    related: [
      { title: 'FAQ', href: '/docs/faq/', desc: 'Frequently asked questions.' },
      { title: 'Help Center', href: '/support/help-center/', desc: 'Official support guides.' },
      { title: 'Discussions', href: '/community/discussions/', desc: 'Ongoing project discussions.' }
    ]
  },
  {
    url: '/community/events/',
    title: 'Community Events',
    h1: 'Community Events',
    description: 'Upcoming and planned Syntax Browser community events, testing sprints, and release streams.',
    category: 'Community',
    breadcrumbs: [{ label: 'Community', href: '/community/' }, { label: 'Events' }],
    badge: 'Events',
    intro: 'Community testing sprints and launch livestreams will be announced here.',
    bodyHtml: `
      <div class="prose">
        ${callout('No Scheduled Events Yet', 'There are currently no scheduled live events. Our first public beta testing sprint will be announced alongside <code>v0.9.0-beta</code>.')}
        <h2>Planned Event Formats</h2>
        <ul>
          <li><strong>Beta Bug Bash:</strong> Coordinated community testing prior to Syntax 1.0.</li>
          <li><strong>Release Walkthroughs:</strong> Live feature demos and Q&amp;A with HarshGuruJi.</li>
        </ul>
      </div>
    `,
    related: [
      { title: 'Newsletter', href: '/newsletter/', desc: 'Stay informed on upcoming events.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'Release timeline.' },
      { title: 'Beta Downloads', href: '/downloads/beta/', desc: 'Beta testing channel.' }
    ]
  },
  {
    url: '/community/showcase/',
    title: 'Community Showcase',
    h1: 'Community Showcase',
    description: 'Themes, extensions, and workflows built by the Syntax Browser community.',
    category: 'Community',
    breadcrumbs: [{ label: 'Community', href: '/community/' }, { label: 'Showcase' }],
    badge: 'Showcase',
    intro: 'Highlighting community-built extensions and workflows once public beta testing begins.',
    bodyHtml: `
      <div class="prose">
        ${callout('Showcase Opening Soon', 'We never fabricate community projects. Real community-submitted extensions and setups will be featured here after <code>v0.9.0-beta</code> launches.')}
        <p>Building a Manifest V3 extension for Syntax? Read our <a href="/developers/extensions/">Extension Development Guide</a>.</p>
      </div>
    `,
    related: [
      { title: 'Extension Development', href: '/developers/extensions/', desc: 'Build for Syntax.' },
      { title: 'Feedback', href: '/community/feedback/', desc: 'Share your setup or ideas.' },
      { title: 'Contributors', href: '/community/contributors/', desc: 'Community recognition.' }
    ]
  },
  {
    url: '/community/contributors/',
    title: 'Contributors',
    h1: 'Project Contributors',
    description: 'Recognition for contributors to Syntax Browser code, documentation, and testing.',
    category: 'Community',
    breadcrumbs: [{ label: 'Community', href: '/community/' }, { label: 'Contributors' }],
    badge: 'Contributors',
    intro: 'Syntax Browser is maintained by Harsh Patel (HarshGuruJi) with open-source community support.',
    bodyHtml: `
      <div class="prose">
        <h2>Core Maintainer</h2>
        <ul>
          <li><strong>Harsh Patel (HarshGuruJi)</strong> — Founder, architecture, branding, and web portal.</li>
        </ul>
        <h2>Community Contributors</h2>
        <p>Verified contributors from <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">GitHub</a> pull requests, bug reports, and translations will be credited here as contributions are merged.</p>
      </div>
    `,
    related: [
      { title: 'Contribute Guide', href: '/developers/contribute/', desc: 'How to get involved.' },
      { title: 'Team', href: '/about/team/', desc: 'Project leadership.' },
      { title: 'Open Source', href: '/open-source/', desc: 'Licensing & credits.' }
    ]
  },
  {
    url: '/community/translations/',
    title: 'Translations & Localization',
    h1: 'Help Translate Syntax Browser',
    description: 'Join localization efforts to make Syntax Browser and its documentation accessible in more languages.',
    category: 'Community',
    breadcrumbs: [{ label: 'Community', href: '/community/' }, { label: 'Translations' }],
    badge: 'Localization',
    intro: 'Help bring Syntax Browser UI strings and documentation to users worldwide.',
    bodyHtml: `
      <div class="prose">
        <h2>Current Language Status</h2>
        <p>The official website and initial <code>v0.9.0-beta</code> builds are authored in <strong>English</strong>. Community localization packs will be coordinated through our <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">GitHub repository</a>.</p>
        <h2>How to Volunteer</h2>
        <p>Let us know which language you would like to translate via the <a href="/contact/">Contact page</a> or <a href="/community/feedback/">Feedback form</a>.</p>
      </div>
    `,
    related: [
      { title: 'Contribute', href: '/developers/contribute/', desc: 'General contribution guide.' },
      { title: 'Documentation', href: '/docs/', desc: 'Current English docs.' },
      { title: 'Accessibility', href: '/accessibility/', desc: 'Inclusive design standards.' }
    ]
  },
  {
    url: '/community/feedback/',
    title: 'Community Feedback',
    h1: 'Share Your Feedback',
    description: 'Send product feedback, UI suggestions, and documentation requests to the Syntax Browser team.',
    category: 'Community',
    breadcrumbs: [{ label: 'Community', href: '/community/' }, { label: 'Feedback' }],
    badge: 'Feedback',
    intro: 'Your feedback directly shapes Syntax Browser priorities.',
    bodyHtml: `
      ${syntaxForm({
        id: 'feedbackForm',
        title: 'Product & Website Feedback',
        submitLabel: 'Validate Feedback',
        noticeText: 'No backend submission endpoint is configured yet on this static site. Please share your feedback on <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">GitHub</a> or via <a href="https://webguruji.online/contact/" target="_blank" rel="noopener">webguruji.online/contact/</a>.',
        fields: [
          { id: 'fbCategory', label: 'Feedback Area', type: 'select', required: true, options: ['Browser UI & Features', 'Privacy & Security', 'Documentation', 'Website Experience', 'Other'] },
          { id: 'fbEmail', label: 'Email (Optional)', type: 'email', required: false, placeholder: 'Optional for follow-up' },
          { id: 'fbDetails', label: 'Your Feedback', type: 'textarea', required: true, rows: 5, placeholder: 'Tell us what works well or what we should improve...' }
        ]
      })}
    `,
    related: [
      { title: 'Request a Feature', href: '/support/request-a-feature/', desc: 'Structured feature proposals.' },
      { title: 'Report a Bug', href: '/support/report-a-bug/', desc: 'Report technical issues.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'See what is already planned.' }
    ]
  },
  {
    url: '/roadmap/',
    title: 'Public Roadmap — Syntax Browser',
    h1: 'Syntax Browser Roadmap',
    description: 'Public development roadmap for Syntax Browser: web portal, Chromium fork, v0.9.0-beta, and Syntax 1.0.',
    category: 'Community',
    breadcrumbs: [{ label: 'Roadmap' }],
    badge: 'Roadmap',
    intro: 'A transparent view of completed, in-progress, and planned milestones.',
    bodyHtml: `
      <div class="prose">
        ${dataTable(['Phase', 'Milestone', 'Status', 'Key Deliverables'], [
          ['Phase 1', 'Official Web Portal', '<span class="badge badge-active">Active</span>', '96 public routes, Docs Center, Search, Sitemaps, and Policies at <code>syntax.webguruji.online</code>.'],
          ['Phase 2', 'Chromium Fork &amp; Branding', '<span class="badge badge-coming">In Progress</span>', 'Custom <code>syntax://</code> scheme, logo replacement, and telemetry removal patches.'],
          ['Phase 3', 'Public Beta (<code>v0.9.0-beta</code>)', '<span class="badge badge-coming">Upcoming</span>', 'Windows &amp; Linux beta builds with SHA-256 checksums.'],
          ['Phase 4', 'Syntax 1.0 Stable', '<span class="badge badge-planned">Planned</span>', 'macOS Universal DMG, auto-update checks via <code>version.json</code>, and stable release.'],
          ['Phase 5', 'Mobile &amp; Optional Sync', '<span class="badge badge-planned">Future</span>', 'Android/iOS evaluation and opt-in end-to-end encrypted sync.']
        ])}
      </div>
    `,
    related: [
      { title: 'Changelog', href: '/changelog/', desc: 'Completed updates.' },
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Current build availability.' },
      { title: 'Contribute', href: '/developers/contribute/', desc: 'Help accelerate milestones.' }
    ]
  }
];
