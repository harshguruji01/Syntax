import { callout, syntaxForm } from '../templates/page-blocks.mjs';

export const businessRoutes = [
  {
    url: '/partners/',
    title: 'Partnerships — Syntax Browser',
    h1: 'Partner with Syntax Browser',
    description: 'Explore privacy-respecting technology, open-source, and distribution partnerships with Syntax Browser.',
    category: 'Business',
    breadcrumbs: [{ label: 'Partners' }],
    badge: 'Partnerships',
    intro: 'Collaborate with HarshGuruJi on open-source tooling, privacy-first integrations, and ecosystem initiatives.',
    bodyHtml: `
      <div class="prose">
        <h2>Partnership Principles</h2>
        <ul>
          <li><strong>User Privacy First:</strong> We do not enter partnerships that require injecting telemetry, adware, or hidden tracking into Syntax Browser.</li>
          <li><strong>Transparency:</strong> Any default search or ecosystem integration is clearly documented.</li>
        </ul>
        <p>Interested in collaborating? Reach out via <a href="/contact/">/contact/</a>.</p>
      </div>
    `,
    related: [
      { title: 'Sponsorships', href: '/sponsorships/', desc: 'Support open-source development.' },
      { title: 'Advertise', href: '/advertise/', desc: 'Privacy-respecting sponsorship info.' },
      { title: 'Contact Us', href: '/contact/', desc: 'Start a conversation.' }
    ]
  },
  {
    url: '/advertise/',
    title: 'Advertise — Syntax Browser',
    h1: 'Advertising & Ethical Promotion',
    description: 'Information about advertising policy and privacy-respecting sponsorships on syntax.webguruji.online.',
    category: 'Business',
    breadcrumbs: [{ label: 'Advertise' }],
    badge: 'Advertising Policy',
    intro: 'Syntax Browser does not sell user data or inject targeted ads into the browser UI.',
    bodyHtml: `
      <div class="prose">
        ${callout('No Behavioral Ad Tracking', 'We do not run ad-tech trackers on <code>syntax.webguruji.online</code> or inside Syntax Browser.')}
        <h2>Ethical Sponsorship Inquiries</h2>
        <p>Organizations aligned with open-source, developer tools, or privacy may inquire about transparent website sponsorships via <a href="/contact/">/contact/</a>.</p>
      </div>
    `,
    related: [
      { title: 'Sponsorships', href: '/sponsorships/', desc: 'Sponsor Syntax Browser.' },
      { title: 'Partnerships', href: '/partners/', desc: 'Technology collaborations.' },
      { title: 'Privacy Policy', href: '/policies/privacy/', desc: 'Our no-tracking commitment.' }
    ]
  },
  {
    url: '/sponsorships/',
    title: 'Sponsorships — Syntax Browser',
    h1: 'Sponsor Syntax Browser',
    description: 'Support ongoing development, build infrastructure, and open-source maintenance of Syntax Browser.',
    category: 'Business',
    breadcrumbs: [{ label: 'Sponsorships' }],
    badge: 'Sponsorships',
    intro: 'Help sustain independent browser engineering and public documentation.',
    bodyHtml: `
      <div class="prose">
        <h2>What Sponsorships Support</h2>
        <ul>
          <li>Build servers and CI runners for compiling Chromium-based desktop releases.</li>
          <li>Code-signing certificates for Windows and macOS installers.</li>
          <li>Hosting and maintenance of open documentation at <code>syntax.webguruji.online</code>.</li>
        </ul>
        <p>To discuss sponsoring Syntax Browser, please contact us via <a href="/contact/">/contact/</a>.</p>
      </div>
    `,
    related: [
      { title: 'Partnerships', href: '/partners/', desc: 'Strategic collaborations.' },
      { title: 'Open Source', href: '/open-source/', desc: 'Our open-source commitment.' },
      { title: 'Roadmap', href: '/roadmap/', desc: 'See what your support accelerates.' }
    ]
  },
  {
    url: '/affiliates/',
    title: 'Affiliates — Syntax Browser',
    h1: 'Affiliate Program Status',
    description: 'Information regarding affiliate programs for Syntax Browser.',
    category: 'Business',
    breadcrumbs: [{ label: 'Affiliates' }],
    badge: 'Not Active',
    badgeClass: 'badge-planned',
    intro: 'Syntax Browser is free software and does not currently operate a paid affiliate program.',
    bodyHtml: `
      <div class="prose">
        ${callout('Program Status', 'There is currently <strong>no active affiliate program</strong>. Beware of third-party sites claiming paid referral links for Syntax Browser.')}
        <p>Creators and educators are welcome to link directly to <a href="/">https://syntax.webguruji.online/</a> and use official assets from our <a href="/press/media-kit/">Media Kit</a>.</p>
      </div>
    `,
    related: [
      { title: 'Media Kit', href: '/press/media-kit/', desc: 'Official logos for creators.' },
      { title: 'Partnerships', href: '/partners/', desc: 'Collaboration opportunities.' },
      { title: 'Sponsorships', href: '/sponsorships/', desc: 'Support Syntax Browser.' }
    ]
  },
  {
    url: '/newsletter/',
    title: 'Newsletter — Syntax Browser',
    h1: 'Release & Project Newsletter',
    description: 'Subscribe to occasional release announcements and milestone updates for Syntax Browser.',
    category: 'Business',
    breadcrumbs: [{ label: 'Newsletter' }],
    badge: 'Updates',
    intro: 'Stay informed when v0.9.0-beta and Syntax 1.0 launch—zero spam, ever.',
    bodyHtml: `
      ${syntaxForm({
        id: 'newsletterForm',
        title: 'Subscribe to Release Updates',
        submitLabel: 'Validate Subscription',
        noticeText: 'No mailing-list backend is configured on this static GitHub Pages site yet. You can follow releases via <a href="/changelog/">/changelog/</a>, <a href="/version.json">/version.json</a>, or <a href="https://github.com/harshguruji01/Syntax" target="_blank" rel="noopener">GitHub</a>.',
        fields: [
          { id: 'nlEmail', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
          { id: 'nlFocus', label: 'Preferred Updates', type: 'select', required: true, options: ['All Major Releases', 'Beta & Testing Builds', 'Developer & API News'] }
        ]
      })}
    `,
    related: [
      { title: 'Changelog', href: '/changelog/', desc: 'Read the latest milestones.' },
      { title: 'Release Notes', href: '/release-notes/', desc: 'Version summaries.' },
      { title: 'Downloads Portal', href: '/downloads/', desc: 'Check platform availability.' }
    ]
  },
  {
    url: '/sitemap/',
    title: 'HTML Sitemap — Syntax Browser',
    h1: 'Website Sitemap',
    description: 'Complete directory of all 96 public routes on syntax.webguruji.online organized by category.',
    category: 'Business',
    breadcrumbs: [{ label: 'Sitemap' }],
    badge: '96 Public Routes',
    intro: 'Browse every public page on Syntax Browser, organized by section. Machine-readable XML is also available at /sitemap.xml.',
    isSitemapPage: true,
    bodyHtml: ''
  },
  {
    url: '/search/',
    title: 'Search — Syntax Browser',
    h1: 'Search Syntax Browser',
    description: 'Search across all 96 public routes, documentation guides, downloads, developer docs, and policies.',
    category: 'Business',
    breadcrumbs: [{ label: 'Search' }],
    badge: 'Site-Wide Search',
    intro: 'Search real published pages, documentation, support guides, and policies.',
    scripts: ['/assets/js/search.js'],
    bodyHtml: `
      <div class="card" style="padding:24px;margin-bottom:24px;">
        <form id="pageSearchForm" role="search" style="display:flex;gap:10px;flex-wrap:wrap;">
          <label for="pageSearchInput" class="dcf-sr">Search Syntax Browser</label>
          <input type="search" id="pageSearchInput" class="form-control" style="flex:1;min-width:220px;" placeholder="Type keywords (e.g. privacy, windows, shortcuts, api, license)..." autocomplete="off" />
          <button type="submit" class="btn btn-primary">Search</button>
        </form>
        <div class="search-cat-pills" id="searchCatPills" role="tablist" aria-label="Filter by category"></div>
        <div id="searchStatus" style="font-size:0.9rem;color:var(--text-muted);margin-bottom:14px;"></div>
        <div id="pageSearchResults" style="display:flex;flex-direction:column;gap:12px;"></div>
      </div>
    `
  }
];
