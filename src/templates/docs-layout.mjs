import { escapeHtml, relatedResources } from './page-blocks.mjs';
import { renderBreadcrumbs } from './layout.mjs';

export function buildDocsCategories(docsPages) {
  const groups = new Map();
  for (const doc of docsPages) {
    const g = doc.docGroup || 'Documentation';
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(doc);
  }
  return Array.from(groups.entries()).map(([group, items]) => ({ group, items }));
}

export function renderDocsMain(route, allDocsPages) {
  const categories = buildDocsCategories(allDocsPages);
  const idx = allDocsPages.findIndex((d) => d.url === route.url);
  const prev = idx > 0 ? allDocsPages[idx - 1] : null;
  const next = idx >= 0 && idx < allDocsPages.length - 1 ? allDocsPages[idx + 1] : null;

  const sidebarHtml = categories.map(({ group, items }) => `
    <div class="docs-cat">
      <div class="docs-cat-title">${escapeHtml(group)}</div>
      <ul>
        ${items.map((item) => `
          <li><a href="${item.url}" class="${item.url === route.url ? 'active' : ''}">${escapeHtml(item.shortTitle || item.title)}</a></li>
        `).join('')}
      </ul>
    </div>
  `).join('');

  const tocHtml = (route.toc && route.toc.length)
    ? `
      <aside class="docs-toc" aria-label="Table of Contents">
        <h4>On This Page</h4>
        <ul>
          ${route.toc.map((t) => `<li><a href="#${t.id}">${escapeHtml(t.title)}</a></li>`).join('')}
        </ul>
      </aside>
    `
    : '<aside class="docs-toc" aria-label="Quick Links"><h4>Docs Quick Links</h4><ul><li><a href="/docs/">Docs Home</a></li><li><a href="/docs/faq/">FAQ</a></li><li><a href="/support/">Support</a></li></ul></aside>';

  const prevNextHtml = (prev || next)
    ? `
      <nav class="docs-prev-next" aria-label="Documentation pagination">
        ${prev ? `<a href="${prev.url}" class="docs-pn-card"><span class="docs-pn-label">← Previous</span><span class="docs-pn-title">${escapeHtml(prev.shortTitle || prev.title)}</span></a>` : '<div></div>'}
        ${next ? `<a href="${next.url}" class="docs-pn-card" style="text-align:right;"><span class="docs-pn-label">Next →</span><span class="docs-pn-title">${escapeHtml(next.shortTitle || next.title)}</span></a>` : '<div></div>'}
      </nav>
    `
    : '';

  return `
    <section class="page-hero">
      <div class="container">
        ${renderBreadcrumbs(route.breadcrumbs)}
        <span class="badge" style="margin-bottom:12px;">${escapeHtml(route.docGroup || 'Documentation')}</span>
        <h1>${escapeHtml(route.h1 || route.title)}</h1>
        <p>${escapeHtml(route.intro || route.description)}</p>
      </div>
    </section>
    <div class="container">
      <div class="docs-shell">
        <aside class="docs-sidebar" aria-label="Documentation Navigation">
          <div style="margin-bottom:14px;">
            <button type="button" class="search-trigger-btn" data-open-search style="width:100%;justify-content:space-between;">
              <span>🔍 Search Docs</span>
              <span class="search-kbd">Ctrl K</span>
            </button>
          </div>
          ${sidebarHtml}
        </aside>
        <article class="docs-main">
          <div class="prose">
            ${route.bodyHtml}
          </div>
          ${prevNextHtml}
          ${relatedResources(route.related)}
        </article>
        ${tocHtml}
      </div>
    </div>
  `;
}
