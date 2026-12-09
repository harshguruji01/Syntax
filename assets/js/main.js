(() => {
  // 1. Theme persistence
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('syntax-theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);

  const themeBtn = document.getElementById('themeToggle');
  const updateThemeIcon = () => {
    if (!themeBtn) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    themeBtn.textContent = isLight ? '🌙' : '☀️';
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  };
  updateThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('syntax-theme', next);
      updateThemeIcon();
    });
  }

  // 2. Desktop dropdown toggles (accessible click + Escape)
  document.querySelectorAll('.nav-dropdown-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = btn.closest('.nav-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.nav-item.open').forEach((el) => {
        el.classList.remove('open');
        const t = el.querySelector('.nav-dropdown-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-item.open').forEach((el) => {
      el.classList.remove('open');
      const t = el.querySelector('.nav-dropdown-toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. Mobile navigation drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('mobileDrawerBackdrop');
  const drawerClose = document.getElementById('mobileDrawerClose');

  const setDrawer = (open) => {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (mobileBtn) mobileBtn.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

  // 4. Highlight active nav item
  const currentPath = window.location.pathname.replace(/index\.html$/, '') || '/';
  document.querySelectorAll('.nav-links a, .mobile-drawer a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath || (href !== '/' && currentPath.startsWith(href))) {
      link.classList.add('active');
    }
  });

  // 5. OS detection for Download CTA
  const osBadge = document.getElementById('detectedOsText');
  if (osBadge) {
    const ua = navigator.userAgent.toLowerCase();
    let osName = 'Desktop & Android';
    if (ua.includes('android')) osName = 'Android (APK)';
    else if (ua.includes('win')) osName = 'Windows (64-bit)';
    else if (ua.includes('mac')) osName = 'macOS (Apple Silicon & Intel)';
    else if (ua.includes('linux')) osName = 'Linux (tar.gz)';
    osBadge.textContent = `Download v0.9.0-beta for ${osName}`;
  }

  // 6. Code block copy buttons
  document.querySelectorAll('.code-copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const codeEl = btn.closest('.code-block')?.querySelector('pre code');
      if (!codeEl) return;
      try {
        await navigator.clipboard.writeText(codeEl.textContent);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      } catch {
        btn.textContent = 'Copy failed';
      }
    });
  });

  // 7. Back-to-top floating button
  const btt = document.getElementById('backToTopBtn');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('visible', window.scrollY > 420);
    }, { passive: true });
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 8. Accessible client-side form validation + honest backend configuration notice
  document.querySelectorAll('form[data-syntax-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach((field) => {
        const errEl = form.querySelector(`[data-error-for="${field.id}"]`);
        const val = field.value.trim();
        let msg = '';
        if (!val) {
          msg = 'This field is required.';
        } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          msg = 'Please enter a valid email address.';
        }
        if (errEl) errEl.textContent = msg;
        field.setAttribute('aria-invalid', msg ? 'true' : 'false');
        if (msg) valid = false;
      });
      if (!valid) return;

      const notice = form.querySelector('.form-notice');
      if (notice) {
        notice.hidden = false;
        notice.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  // 9. Global Quick Search Modal (Ctrl+K / Cmd+K)
  const modal = document.getElementById('syntaxSearchModal');
  const openModalBtns = document.querySelectorAll('[data-open-search]');
  const closeModalBtn = document.getElementById('closeSearchModal');
  const modalInput = document.getElementById('modalSearchInput');
  const modalResults = document.getElementById('modalSearchResults');
  let searchIndexCache = null;
  let activeIdx = -1;

  const loadIndex = async () => {
    if (searchIndexCache) return searchIndexCache;
    try {
      const res = await fetch('/assets/js/search-index.json');
      if (res.ok) searchIndexCache = await res.json();
    } catch { /* ignore */ }
    return searchIndexCache || [];
  };

  const escapeHtml = (str) => str.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const highlight = (text, q) => {
    if (!q) return escapeHtml(text);
    const safeQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return escapeHtml(text).replace(new RegExp(`(${safeQ})`, 'gi'), '<mark class="search-highlight">$1</mark>');
  };

  const renderModalResults = async (query) => {
    if (!modalResults) return;
    const index = await loadIndex();
    const q = query.trim().toLowerCase();
    const matches = q
      ? index.filter((item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.url.toLowerCase().includes(q) ||
          (item.keywords || '').toLowerCase().includes(q)
        ).slice(0, 10)
      : index.slice(0, 8);

    activeIdx = -1;
    if (!matches.length) {
      modalResults.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted);">No matching pages found for "<strong>${escapeHtml(query)}</strong>". Try <a href="/search/?q=${encodeURIComponent(query)}">full search</a>.</div>`;
      return;
    }
    modalResults.innerHTML = matches.map((m) => `
      <a href="${m.url}" class="search-result-item">
        <div class="search-result-meta">
          <span class="badge">${escapeHtml(m.category)}</span>
          <code>${escapeHtml(m.url)}</code>
        </div>
        <strong style="color:var(--text);">${highlight(m.title, query.trim())}</strong>
        <span style="font-size:0.84rem;color:var(--text-muted);">${highlight(m.description, query.trim())}</span>
      </a>
    `).join('') + `<div style="padding:8px 12px;border-top:1px solid var(--border);text-align:right;font-size:0.82rem;"><a href="/search/?q=${encodeURIComponent(query.trim())}">Open full search results →</a></div>`;
  };

  const openSearch = () => {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (modalInput) {
      modalInput.focus();
      renderModalResults(modalInput.value);
    }
  };

  const closeSearch = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  openModalBtns.forEach((b) => b.addEventListener('click', openSearch));
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeSearch);
  if (modal) {
    modal.addEventListener('click', (e) => { if (e.target === modal) closeSearch(); });
  }
  if (modalInput) {
    modalInput.addEventListener('input', () => renderModalResults(modalInput.value));
    modalInput.addEventListener('keydown', (e) => {
      const items = modalResults?.querySelectorAll('.search-result-item') || [];
      if (e.key === 'ArrowDown' && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle('active', i === activeIdx));
      } else if (e.key === 'ArrowUp' && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle('active', i === activeIdx));
      } else if (e.key === 'Enter') {
        if (activeIdx >= 0 && items[activeIdx]) {
          e.preventDefault();
          window.location.href = items[activeIdx].getAttribute('href');
        } else if (modalInput.value.trim()) {
          window.location.href = `/search/?q=${encodeURIComponent(modalInput.value.trim())}`;
        }
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      closeSearch();
      setDrawer(false);
    }
  });
})();
