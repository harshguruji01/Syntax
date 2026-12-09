(() => {
  const tabsContainer = document.getElementById('tabsContainer');
  const newTabBtn = document.getElementById('newTabBtn');
  const privateWinBtn = document.getElementById('privateWinBtn');
  const privateBadge = document.getElementById('privateBadge');
  const backBtn = document.getElementById('backBtn');
  const forwardBtn = document.getElementById('forwardBtn');
  const reloadBtn = document.getElementById('reloadBtn');
  const homeBtn = document.getElementById('homeBtn');
  const omniboxForm = document.getElementById('omniboxForm');
  const omniboxInput = document.getElementById('omniboxInput');
  const schemeIcon = document.getElementById('schemeIcon');
  const bookmarkBtn = document.getElementById('bookmarkBtn');
  const shieldBtn = document.getElementById('shieldBtn');
  const shieldCount = document.getElementById('shieldCount');
  const suggestDropdown = document.getElementById('suggestDropdown');

  let currentState = null;
  let suggestTimer = null;

  function renderState(state) {
    currentState = state;
    document.documentElement.setAttribute('data-theme', state.settings?.theme || 'dark');
    if (privateBadge) privateBadge.hidden = !state.isPrivate;

    const activeTab = state.tabs.find((t) => t.id === state.activeTabId);

    // Tabs
    tabsContainer.innerHTML = '';
    for (const tab of state.tabs) {
      const el = document.createElement('div');
      el.className = `tab-item ${tab.id === state.activeTabId ? 'active' : ''}`;
      el.setAttribute('role', 'tab');
      el.setAttribute('aria-selected', tab.id === state.activeTabId ? 'true' : 'false');
      el.title = tab.title || tab.url;

      const fav = document.createElement('img');
      fav.className = 'tab-favicon';
      fav.src = tab.favicon || '../../assets/logo.png';
      fav.alt = '';
      fav.onerror = () => { fav.src = '../../assets/logo.png'; };

      const titleSpan = document.createElement('span');
      titleSpan.className = 'tab-title';
      titleSpan.textContent = tab.loading ? 'Loading...' : (tab.title || tab.url);

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'tab-close';
      closeBtn.textContent = '×';
      closeBtn.title = 'Close Tab';
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.syntaxAPI.closeTab(tab.id);
      });

      el.addEventListener('click', () => window.syntaxAPI.switchTab(tab.id));
      el.append(fav, titleSpan, closeBtn);
      tabsContainer.appendChild(el);
    }

    if (activeTab) {
      if (document.activeElement !== omniboxInput) {
        omniboxInput.value = activeTab.url || '';
      }
      backBtn.disabled = !activeTab.canGoBack;
      forwardBtn.disabled = !activeTab.canGoForward;
      reloadBtn.textContent = activeTab.loading ? '✕' : '↻';
      reloadBtn.dataset.loading = activeTab.loading ? '1' : '0';

      if (activeTab.url.startsWith('https://')) schemeIcon.textContent = '🔒';
      else if (activeTab.url.startsWith('syntax://')) schemeIcon.textContent = '⚡';
      else schemeIcon.textContent = '🔍';

      const isSaved = (state.bookmarks || []).some((b) => b.url === activeTab.url);
      bookmarkBtn.textContent = isSaved ? '★' : '☆';
      bookmarkBtn.classList.toggle('saved', isSaved);

      shieldCount.textContent = String(activeTab.blockedCount || 0);
    }

    shieldBtn.classList.toggle('off', !state.settings?.shieldEnabled);
  }

  window.syntaxAPI.onState(renderState);

  newTabBtn.addEventListener('click', () => window.syntaxAPI.newTab('syntax://newtab'));
  privateWinBtn.addEventListener('click', () => window.syntaxAPI.newWindow(true));
  backBtn.addEventListener('click', () => window.syntaxAPI.navAction('back'));
  forwardBtn.addEventListener('click', () => window.syntaxAPI.navAction('forward'));
  reloadBtn.addEventListener('click', () => {
    window.syntaxAPI.navAction(reloadBtn.dataset.loading === '1' ? 'stop' : 'reload');
  });
  homeBtn.addEventListener('click', () => window.syntaxAPI.navAction('home'));
  bookmarkBtn.addEventListener('click', () => window.syntaxAPI.toggleBookmark());

  shieldBtn.addEventListener('click', async () => {
    const next = !(currentState?.settings?.shieldEnabled ?? true);
    await window.syntaxAPI.updateSettings({ shieldEnabled: next });
  });

  document.getElementById('bookmarksPageBtn').addEventListener('click', () => window.syntaxAPI.navigate('syntax://bookmarks'));
  document.getElementById('downloadsPageBtn').addEventListener('click', () => window.syntaxAPI.navigate('syntax://downloads'));
  document.getElementById('historyPageBtn').addEventListener('click', () => window.syntaxAPI.navigate('syntax://history'));
  document.getElementById('settingsPageBtn').addEventListener('click', () => window.syntaxAPI.navigate('syntax://settings'));

  omniboxForm.addEventListener('submit', (e) => {
    e.preventDefault();
    suggestDropdown.hidden = true;
    const val = omniboxInput.value.trim();
    if (val) {
      window.syntaxAPI.navigate(val);
      omniboxInput.blur();
    }
  });

  omniboxInput.addEventListener('focus', () => omniboxInput.select());
  omniboxInput.addEventListener('input', () => {
    clearTimeout(suggestTimer);
    const q = omniboxInput.value.trim();
    if (!q || q.startsWith('syntax://') || q.includes('.')) {
      suggestDropdown.hidden = true;
      return;
    }
    suggestTimer = setTimeout(async () => {
      const list = await window.syntaxAPI.suggest(q);
      if (!list || !list.length) {
        suggestDropdown.hidden = true;
        return;
      }
      suggestDropdown.innerHTML = '';
      for (const item of list) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'suggest-item';
        btn.textContent = `🔍  ${item}`;
        btn.addEventListener('mousedown', (ev) => {
          ev.preventDefault();
          omniboxInput.value = item;
          suggestDropdown.hidden = true;
          window.syntaxAPI.navigate(item);
        });
        suggestDropdown.appendChild(btn);
      }
      suggestDropdown.hidden = false;
    }, 180);
  });

  omniboxInput.addEventListener('blur', () => {
    setTimeout(() => { suggestDropdown.hidden = true; }, 140);
  });

  // Global keyboard shortcuts inside Chrome UI
  document.addEventListener('keydown', (e) => {
    const ctrl = e.ctrlKey || e.metaKey;
    if (ctrl && e.key.toLowerCase() === 't') { e.preventDefault(); window.syntaxAPI.newTab('syntax://newtab'); }
    else if (ctrl && e.key.toLowerCase() === 'w' && currentState?.activeTabId) { e.preventDefault(); window.syntaxAPI.closeTab(currentState.activeTabId); }
    else if (ctrl && e.key.toLowerCase() === 'l') { e.preventDefault(); omniboxInput.focus(); omniboxInput.select(); }
    else if (ctrl && e.key.toLowerCase() === 'r') { e.preventDefault(); window.syntaxAPI.navAction('reload'); }
    else if (ctrl && e.key.toLowerCase() === 'd') { e.preventDefault(); window.syntaxAPI.toggleBookmark(); }
    else if (ctrl && e.key.toLowerCase() === 'h') { e.preventDefault(); window.syntaxAPI.navigate('syntax://history'); }
    else if (ctrl && e.key.toLowerCase() === 'j') { e.preventDefault(); window.syntaxAPI.navigate('syntax://downloads'); }
    else if (ctrl && e.shiftKey && e.key.toLowerCase() === 'n') { e.preventDefault(); window.syntaxAPI.newWindow(true); }
    else if (e.key === 'F12') { e.preventDefault(); window.syntaxAPI.navAction('devtools'); }
  });
})();
