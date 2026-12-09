(() => {
  const form = document.getElementById('pageSearchForm');
  const input = document.getElementById('pageSearchInput');
  const pillsWrap = document.getElementById('searchCatPills');
  const statusEl = document.getElementById('searchStatus');
  const resultsEl = document.getElementById('pageSearchResults');
  if (!input || !resultsEl) return;

  let index = [];
  let activeCategory = 'All';

  const escapeHtml = (str = '') => String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const highlight = (text, q) => {
    if (!q) return escapeHtml(text);
    const safeQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return escapeHtml(text).replace(new RegExp(`(${safeQ})`, 'gi'), '<mark class="search-highlight">$1</mark>');
  };

  const renderPills = (categories) => {
    if (!pillsWrap) return;
    pillsWrap.innerHTML = ['All', ...categories].map((cat) => `
      <button type="button" class="search-cat-pill ${cat === activeCategory ? 'active' : ''}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
    `).join('');
    pillsWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-cat');
        renderPills(categories);
        renderResults();
      });
    });
  };

  const renderResults = () => {
    const q = input.value.trim();
    const lowerQ = q.toLowerCase();

    const filtered = index.filter((item) => {
      const catOk = activeCategory === 'All' || item.category === activeCategory;
      if (!catOk) return false;
      if (!lowerQ) return true;
      return (
        item.title.toLowerCase().includes(lowerQ) ||
        item.description.toLowerCase().includes(lowerQ) ||
        item.category.toLowerCase().includes(lowerQ) ||
        item.url.toLowerCase().includes(lowerQ) ||
        (item.keywords || '').toLowerCase().includes(lowerQ) ||
        (item.excerpt || '').toLowerCase().includes(lowerQ)
      );
    });

    if (!q && activeCategory === 'All') {
      statusEl.textContent = `Showing all ${filtered.length} published pages. Type keywords above to filter.`;
    } else if (!filtered.length) {
      statusEl.textContent = `No results found for "${q}" in ${activeCategory}.`;
    } else {
      statusEl.textContent = `Found ${filtered.length} matching page${filtered.length === 1 ? '' : 's'}${q ? ` for "${q}"` : ''}.`;
    }

    if (!filtered.length) {
      resultsEl.innerHTML = `
        <div class="callout">
          <strong>No matching pages:</strong> Try broader keywords like <code>privacy</code>, <code>windows</code>, <code>shortcuts</code>, <code>api</code>, or browse the <a href="/sitemap/">full HTML Sitemap</a>.
        </div>
      `;
      return;
    }

    resultsEl.innerHTML = filtered.map((item) => `
      <a href="${item.url}" class="card" style="padding:18px;display:block;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
          <span class="badge">${escapeHtml(item.category)}</span>
          <code style="font-size:0.8rem;">${escapeHtml(item.url)}</code>
        </div>
        <h3 style="margin:0 0 6px;color:var(--text);">${highlight(item.title, q)}</h3>
        <p style="margin:0;color:var(--text-muted);">${highlight(item.description, q)}</p>
      </a>
    `).join('');
  };

  const init = async () => {
    try {
      const res = await fetch('/assets/js/search-index.json');
      if (res.ok) index = await res.json();
    } catch {
      statusEl.textContent = 'Unable to load search index.';
      return;
    }

    const categories = Array.from(new Set(index.map((i) => i.category)));
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get('q') || '';
    if (initialQ) input.value = initialQ;

    renderPills(categories);
    renderResults();
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      const nextUrl = q ? `/search/?q=${encodeURIComponent(q)}` : '/search/';
      window.history.replaceState(null, '', nextUrl);
      renderResults();
    });
  }
  input.addEventListener('input', renderResults);

  init();
})();
