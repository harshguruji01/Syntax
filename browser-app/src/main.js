const { app, BrowserWindow, WebContentsView, ipcMain, session, shell, Menu } = require('electron');
const path = require('node:path');
const fs = require('node:fs');

const SEARCH_ENGINES = {
  google: { name: 'Google', url: 'https://www.google.com/search?q=' },
  duckduckgo: { name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
  bing: { name: 'Bing', url: 'https://www.bing.com/search?q=' },
  brave: { name: 'Brave Search', url: 'https://search.brave.com/search?q=' }
};

const TRACKER_DOMAINS = [
  'doubleclick.net', 'googlesyndication.com', 'googleadservices.com',
  'google-analytics.com', 'googletagmanager.com', 'connect.facebook.net',
  'scorecardresearch.com', 'taboola.com', 'outbrain.com', 'adnxs.com',
  'criteo.com', 'hotjar.com', 'mixpanel.com', 'segment.io', 'amplitude.com'
];

const INTERNAL_PAGES = {
  newtab: 'newtab.html',
  settings: 'settings.html',
  bookmarks: 'bookmarks.html',
  history: 'history.html',
  downloads: 'downloads.html',
  about: 'about.html'
};

function getDataFile(name) {
  return path.join(app.getPath('userData'), name);
}

function readJson(file, fallback) {
  try {
    if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch { /* ignore */ }
  return fallback;
}

function writeJson(file, data) {
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
  } catch { /* ignore */ }
}

let settings = {
  searchEngine: 'google',
  theme: 'dark',
  shieldEnabled: true,
  httpsUpgrade: true,
  showBookmarksBar: true,
  defaultPromptDismissed: false,
  homepage: 'syntax://newtab'
};
let bookmarks = [];
let historyLog = [];
let downloadsLog = [];

const windowsState = new Map();

function internalFileUrl(slug) {
  const fileName = INTERNAL_PAGES[slug] || INTERNAL_PAGES.newtab;
  const fullPath = path.join(__dirname, 'renderer', 'internals', fileName);
  return `file://${fullPath.replace(/\\/g, '/')}`;
}

function fileUrlToSyntax(url) {
  if (!url || !url.startsWith('file://')) return url;
  const match = url.match(/\/internals\/([a-z]+)\.html/i);
  if (match && INTERNAL_PAGES[match[1]]) return `syntax://${match[1]}`;
  return url;
}

function resolveInputToTarget(rawInput) {
  const input = String(rawInput || '').trim();
  if (!input) return { targetUrl: internalFileUrl('newtab'), displayUrl: 'syntax://newtab' };

  if (input.startsWith('syntax://')) {
    const slug = input.replace(/^syntax:\/\//, '').split(/[/?#]/)[0].toLowerCase() || 'newtab';
    return { targetUrl: internalFileUrl(INTERNAL_PAGES[slug] ? slug : 'newtab'), displayUrl: `syntax://${INTERNAL_PAGES[slug] ? slug : 'newtab'}` };
  }

  if (/^https?:\/\//i.test(input) || /^file:\/\//i.test(input)) {
    return { targetUrl: input, displayUrl: input };
  }

  if (!/\s/.test(input) && (/^localhost(:\d+)?(\/|$)/i.test(input) || /^[a-z0-9-]+(\.[a-z0-9-]+)+(:\d+)?(\/.*)?$/i.test(input))) {
    const scheme = /^localhost/i.test(input) ? 'http://' : 'https://';
    const full = `${scheme}${input}`;
    return { targetUrl: full, displayUrl: full };
  }

  const engine = SEARCH_ENGINES[settings.searchEngine] || SEARCH_ENGINES.google;
  const searchUrl = `${engine.url}${encodeURIComponent(input)}`;
  return { targetUrl: searchUrl, displayUrl: searchUrl };
}

function getChromeHeight(state) {
  let h = 92; // Tab strip (38) + Toolbar (54)
  if (settings.showBookmarksBar) h += 30;
  if (state.showDefaultBanner) h += 36;
  if (state.findOpen) h += 42;
  return h;
}

function layoutActiveTab(state) {
  if (!state || state.win.isDestroyed()) return;
  const [w, h] = state.win.getContentSize();
  const top = getChromeHeight(state);
  for (const [id, tab] of state.tabs.entries()) {
    if (id === state.activeTabId) {
      tab.view.setBounds({ x: 0, y: top, width: w, height: Math.max(100, h - top) });
      tab.view.setVisible(true);
    } else {
      tab.view.setVisible(false);
    }
  }
}

function createBrowserWindow(isPrivate = false, initialUrl = 'syntax://newtab') {
  Menu.setApplicationMenu(null);

  const win = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 820,
    minHeight: 560,
    title: isPrivate ? 'Syntax Browser (Private)' : 'Syntax Browser',
    icon: path.join(__dirname, '..', 'assets', 'logo.png'),
    backgroundColor: settings.theme === 'light' ? '#f8fafc' : '#07090f',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  const isDef = app.isDefaultProtocolClient('http');
  const state = {
    win,
    isPrivate,
    tabs: new Map(),
    activeTabId: null,
    nextTabId: 1,
    closedTabs: [],
    showDefaultBanner: !isPrivate && !isDef && !settings.defaultPromptDismissed,
    findOpen: false,
    findStatus: ''
  };
  windowsState.set(win.id, state);

  win.loadFile(path.join(__dirname, 'renderer', 'chrome.html'));
  win.webContents.on('before-input-event', (e, input) => handleShortcut(state, e, input));
  win.on('resize', () => layoutActiveTab(state));
  win.on('maximize', () => setTimeout(() => layoutActiveTab(state), 50));
  win.on('unmaximize', () => setTimeout(() => layoutActiveTab(state), 50));

  win.webContents.once('did-finish-load', () => {
    createTab(state, initialUrl, true);
    broadcastState(state);
  });

  win.on('closed', () => {
    for (const tab of state.tabs.values()) {
      try { tab.view.webContents.close(); } catch { /* ignore */ }
    }
    state.tabs.clear();
    windowsState.delete(win.id);
  });

  return win;
}

function createTab(state, rawUrl = 'syntax://newtab', activate = true, pinned = false) {
  const id = state.nextTabId++;
  const { targetUrl, displayUrl } = resolveInputToTarget(rawUrl);
  const partition = state.isPrivate ? 'temp-syntax-private' : 'persist:syntax-default';

  const view = new WebContentsView({
    webPreferences: {
      partition,
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  state.win.contentView.addChildView(view);

  const tab = {
    id,
    view,
    title: displayUrl.startsWith('syntax://') ? 'New Tab' : displayUrl,
    url: displayUrl,
    favicon: '',
    loading: true,
    blockedCount: 0,
    pinned,
    muted: false,
    canGoBack: false,
    canGoForward: false
  };
  state.tabs.set(id, tab);

  const wc = view.webContents;

  wc.setWindowOpenHandler(({ url }) => {
    createTab(state, url, true);
    return { action: 'deny' };
  });

  wc.on('did-start-loading', () => {
    tab.loading = true;
    broadcastState(state);
  });

  wc.on('did-stop-loading', () => {
    tab.loading = false;
    tab.canGoBack = wc.navigationHistory.canGoBack();
    tab.canGoForward = wc.navigationHistory.canGoForward();
    broadcastState(state);
  });

  wc.on('did-navigate', (_e, navUrl) => {
    const cleanUrl = fileUrlToSyntax(navUrl);
    tab.url = cleanUrl;
    tab.blockedCount = 0;
    tab.canGoBack = wc.navigationHistory.canGoBack();
    tab.canGoForward = wc.navigationHistory.canGoForward();
    if (!state.isPrivate && !cleanUrl.startsWith('syntax://')) {
      if (!historyLog.length || historyLog[0].url !== cleanUrl) {
        historyLog.unshift({ url: cleanUrl, title: tab.title || cleanUrl, time: Date.now() });
        historyLog = historyLog.slice(0, 300);
      } else {
        historyLog[0].time = Date.now();
      }
      writeJson(getDataFile('history.json'), historyLog);
    }
    broadcastState(state);
  });

  wc.on('did-navigate-in-page', (_e, navUrl) => {
    tab.url = fileUrlToSyntax(navUrl);
    tab.canGoBack = wc.navigationHistory.canGoBack();
    tab.canGoForward = wc.navigationHistory.canGoForward();
    broadcastState(state);
  });

  wc.on('page-title-updated', (_e, title) => {
    tab.title = title || tab.url;
    if (!state.isPrivate && historyLog.length && historyLog[0].url === tab.url) {
      historyLog[0].title = tab.title;
      writeJson(getDataFile('history.json'), historyLog);
    }
    broadcastState(state);
  });

  wc.on('page-favicon-updated', (_e, favicons) => {
    tab.favicon = favicons[0] || '';
    broadcastState(state);
  });

  wc.on('found-in-page', (_e, result) => {
    state.findStatus = result.matches ? `${result.activeMatchOrdinal}/${result.matches}` : '0/0';
    broadcastState(state);
  });

  wc.on('before-input-event', (e, input) => {
    handleShortcut(state, e, input);
  });

  wc.loadURL(targetUrl);

  if (activate) {
    state.activeTabId = id;
    layoutActiveTab(state);
  }
  broadcastState(state);
  return id;
}

function closeTabById(state, tabId) {
  if (!state || !state.tabs.has(tabId)) return;
  const tab = state.tabs.get(tabId);
  if (!state.isPrivate && tab.url) {
    state.closedTabs.push(tab.url);
    if (state.closedTabs.length > 20) state.closedTabs.shift();
  }
  state.win.contentView.removeChildView(tab.view);
  try { tab.view.webContents.close(); } catch { /* ignore */ }
  state.tabs.delete(tabId);
  if (state.tabs.size === 0) createTab(state, 'syntax://newtab', true);
  else if (state.activeTabId === tabId) {
    const keys = Array.from(state.tabs.keys());
    state.activeTabId = keys[keys.length - 1];
    layoutActiveTab(state);
  }
  broadcastState(state);
}

function handleShortcut(state, e, input) {
  if (input.type !== 'keyDown') return;
  const ctrl = input.control || input.meta;
  const shift = input.shift;
  const alt = input.alt;
  const key = (input.key || '').toLowerCase();
  const tab = state.tabs.get(state.activeTabId);
  const wc = tab?.view?.webContents;

  if (ctrl && !shift && !alt && key === 't') {
    e.preventDefault();
    createTab(state, 'syntax://newtab', true);
  } else if (ctrl && shift && !alt && key === 't') {
    e.preventDefault();
    const last = state.closedTabs.pop();
    if (last) createTab(state, last, true);
  } else if ((ctrl && !shift && !alt && key === 'w') || (ctrl && key === 'f4')) {
    e.preventDefault();
    if (state.activeTabId) closeTabById(state, state.activeTabId);
  } else if (ctrl && key === 'tab') {
    e.preventDefault();
    const keys = Array.from(state.tabs.keys());
    if (keys.length > 1) {
      const idx = keys.indexOf(state.activeTabId);
      const nextIdx = shift ? (idx - 1 + keys.length) % keys.length : (idx + 1) % keys.length;
      state.activeTabId = keys[nextIdx];
      layoutActiveTab(state);
      broadcastState(state);
    }
  } else if (ctrl && !shift && !alt && /^[1-9]$/.test(key)) {
    e.preventDefault();
    const keys = Array.from(state.tabs.keys());
    const targetIdx = key === '9' ? keys.length - 1 : Math.min(Number(key) - 1, keys.length - 1);
    if (keys[targetIdx]) {
      state.activeTabId = keys[targetIdx];
      layoutActiveTab(state);
      broadcastState(state);
    }
  } else if ((ctrl && !shift && key === 'l') || (alt && key === 'd') || key === 'f6') {
    e.preventDefault();
    state.win.webContents.focus();
    state.win.webContents.send('syntax:focus-omnibox');
  } else if ((ctrl && !alt && key === 'r') || key === 'f5') {
    e.preventDefault();
    if (wc) shift ? wc.reloadIgnoringCache() : wc.reload();
  } else if (alt && key === 'arrowleft') {
    e.preventDefault();
    if (wc && wc.navigationHistory.canGoBack()) wc.navigationHistory.goBack();
  } else if (alt && key === 'arrowright') {
    e.preventDefault();
    if (wc && wc.navigationHistory.canGoForward()) wc.navigationHistory.goForward();
  } else if (ctrl && !shift && key === 'd') {
    e.preventDefault();
    if (tab && !tab.url.startsWith('syntax://')) {
      const idx = bookmarks.findIndex((b) => b.url === tab.url);
      if (idx >= 0) bookmarks.splice(idx, 1);
      else bookmarks.unshift({ title: tab.title || tab.url, url: tab.url });
      writeJson(getDataFile('bookmarks.json'), bookmarks);
      broadcastState(state);
    }
  } else if (ctrl && !shift && key === 'h') {
    e.preventDefault();
    if (wc) wc.loadURL(resolveInputToTarget('syntax://history').targetUrl);
  } else if (ctrl && !shift && key === 'j') {
    e.preventDefault();
    if (wc) wc.loadURL(resolveInputToTarget('syntax://downloads').targetUrl);
  } else if (ctrl && !shift && key === 'f') {
    e.preventDefault();
    state.findOpen = true;
    state.win.webContents.focus();
    layoutActiveTab(state);
    broadcastState(state);
  } else if (ctrl && !shift && key === 'n') {
    e.preventDefault();
    createBrowserWindow(false);
  } else if (ctrl && shift && key === 'n') {
    e.preventDefault();
    createBrowserWindow(true);
  } else if (ctrl && (key === '=' || key === '+')) {
    e.preventDefault();
    if (wc) wc.setZoomFactor(Math.min(2.5, wc.getZoomFactor() + 0.1));
  } else if (ctrl && key === '-') {
    e.preventDefault();
    if (wc) wc.setZoomFactor(Math.max(0.5, wc.getZoomFactor() - 0.1));
  } else if (ctrl && key === '0') {
    e.preventDefault();
    if (wc) wc.setZoomFactor(1);
  } else if (key === 'f12' || (ctrl && shift && key === 'i')) {
    e.preventDefault();
    if (wc) {
      if (wc.isDevToolsOpened()) wc.closeDevTools();
      else wc.openDevTools({ mode: 'detach' });
    }
  }
}

function broadcastState(state) {
  if (!state || state.win.isDestroyed()) return;
  const tabsList = Array.from(state.tabs.values())
    .sort((a, b) => Number(b.pinned) - Number(a.pinned))
    .map((t) => ({
      id: t.id,
      title: t.title,
      url: t.url,
      favicon: t.favicon,
      loading: t.loading,
      blockedCount: t.blockedCount,
      pinned: t.pinned,
      muted: t.muted,
      canGoBack: t.canGoBack,
      canGoForward: t.canGoForward
    }));
  state.win.webContents.send('syntax:state', {
    isPrivate: state.isPrivate,
    activeTabId: state.activeTabId,
    tabs: tabsList,
    settings,
    bookmarks,
    showDefaultBanner: state.showDefaultBanner,
    findOpen: state.findOpen,
    findStatus: state.findStatus,
    isDefaultBrowser: app.isDefaultProtocolClient('http')
  });
}

function getStateForEvent(event) {
  const senderWin = BrowserWindow.fromWebContents(event.sender);
  if (senderWin && windowsState.has(senderWin.id)) return windowsState.get(senderWin.id);
  for (const st of windowsState.values()) {
    for (const tab of st.tabs.values()) {
      if (tab.view.webContents.id === event.sender.id) return st;
    }
  }
  return null;
}

function setupPrivacyAndDownloads(sess) {
  sess.webRequest.onBeforeRequest((details, callback) => {
    const url = details.url;
    const lower = url.toLowerCase();
    if (lower.startsWith('file://') || lower.startsWith('devtools://')) {
      return callback({ cancel: false });
    }

    if (settings.shieldEnabled && settings.httpsUpgrade && details.resourceType === 'mainFrame' && lower.startsWith('http://')) {
      if (!/^http:\/\/(localhost|127\.0\.0\.1|\[::1\])/i.test(url)) {
        return callback({ redirectURL: url.replace(/^http:\/\//i, 'https://') });
      }
    }

    if (settings.shieldEnabled && details.resourceType !== 'mainFrame') {
      const isTracker = TRACKER_DOMAINS.some((dom) => lower.includes(dom));
      if (isTracker) {
        for (const st of windowsState.values()) {
          for (const tab of st.tabs.values()) {
            if (tab.view.webContents.id === details.webContentsId) {
              tab.blockedCount++;
              broadcastState(st);
            }
          }
        }
        return callback({ cancel: true });
      }
    }
    callback({ cancel: false });
  });

  sess.on('will-download', (_event, item) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      filename: item.getFilename(),
      url: item.getURL(),
      totalBytes: item.getTotalBytes(),
      receivedBytes: 0,
      state: 'progressing',
      savePath: '',
      time: Date.now()
    };
    downloadsLog.unshift(entry);
    downloadsLog = downloadsLog.slice(0, 100);

    item.on('updated', () => {
      entry.receivedBytes = item.getReceivedBytes();
      entry.totalBytes = item.getTotalBytes();
      entry.savePath = item.getSavePath();
    });
    item.once('done', (_e, stateStr) => {
      entry.state = stateStr;
      entry.receivedBytes = item.getReceivedBytes();
      entry.savePath = item.getSavePath();
      writeJson(getDataFile('downloads.json'), downloadsLog);
    });
  });
}

app.whenReady().then(() => {
  settings = { ...settings, ...readJson(getDataFile('settings.json'), {}) };
  bookmarks = readJson(getDataFile('bookmarks.json'), [
    { title: 'Google', url: 'https://www.google.com/' },
    { title: 'Syntax Portal', url: 'https://syntax.webguruji.online/' },
    { title: 'HarshGuruJi', url: 'https://webguruji.online/' },
    { title: 'GitHub', url: 'https://github.com/harshguruji01/Syntax' }
  ]);
  historyLog = readJson(getDataFile('history.json'), []);
  downloadsLog = readJson(getDataFile('downloads.json'), []);

  setupPrivacyAndDownloads(session.fromPartition('persist:syntax-default'));
  setupPrivacyAndDownloads(session.fromPartition('temp-syntax-private'));

  ipcMain.handle('syntax:get-state', (e) => {
    const st = getStateForEvent(e);
    return {
      isPrivate: st?.isPrivate || false,
      settings,
      bookmarks,
      history: historyLog,
      downloads: downloadsLog,
      searchEngines: SEARCH_ENGINES,
      isDefaultBrowser: app.isDefaultProtocolClient('http'),
      versions: {
        syntax: app.getVersion(),
        electron: process.versions.electron,
        chrome: process.versions.chrome,
        node: process.versions.node
      }
    };
  });

  ipcMain.on('syntax:new-tab', (e, url) => {
    const st = getStateForEvent(e);
    if (st) createTab(st, url || settings.homepage, true);
  });

  ipcMain.on('syntax:switch-tab', (e, tabId) => {
    const st = getStateForEvent(e);
    if (st && st.tabs.has(tabId)) {
      st.activeTabId = tabId;
      layoutActiveTab(st);
      broadcastState(st);
    }
  });

  ipcMain.on('syntax:close-tab', (e, tabId) => {
    const st = getStateForEvent(e);
    closeTabById(st, tabId);
  });

  ipcMain.on('syntax:tab-action', (e, { tabId, action }) => {
    const st = getStateForEvent(e);
    const tab = st?.tabs.get(tabId || st.activeTabId);
    if (!tab) return;
    if (action === 'pin') tab.pinned = !tab.pinned;
    else if (action === 'mute') {
      tab.muted = !tab.muted;
      tab.view.webContents.setAudioMuted(tab.muted);
    } else if (action === 'duplicate') {
      createTab(st, tab.url, true);
      return;
    }
    broadcastState(st);
  });

  ipcMain.on('syntax:navigate', (e, rawInput) => {
    const st = getStateForEvent(e);
    const tab = st?.tabs.get(st.activeTabId);
    if (!tab) return;
    tab.view.webContents.loadURL(resolveInputToTarget(rawInput).targetUrl);
  });

  ipcMain.on('syntax:nav-action', (e, action) => {
    const st = getStateForEvent(e);
    const tab = st?.tabs.get(st.activeTabId);
    if (!tab) return;
    const wc = tab.view.webContents;
    if (action === 'back' && wc.navigationHistory.canGoBack()) wc.navigationHistory.goBack();
    else if (action === 'forward' && wc.navigationHistory.canGoForward()) wc.navigationHistory.goForward();
    else if (action === 'reload') wc.reload();
    else if (action === 'stop') wc.stop();
    else if (action === 'home') wc.loadURL(resolveInputToTarget(settings.homepage).targetUrl);
    else if (action === 'zoom-in') wc.setZoomFactor(Math.min(2.5, wc.getZoomFactor() + 0.1));
    else if (action === 'zoom-out') wc.setZoomFactor(Math.max(0.5, wc.getZoomFactor() - 0.1));
    else if (action === 'zoom-reset') wc.setZoomFactor(1);
    else if (action === 'devtools') {
      if (wc.isDevToolsOpened()) wc.closeDevTools();
      else wc.openDevTools({ mode: 'detach' });
    }
  });

  ipcMain.on('syntax:find-toggle', (e, open) => {
    const st = getStateForEvent(e);
    if (!st) return;
    st.findOpen = Boolean(open);
    if (!st.findOpen) {
      st.findStatus = '';
      const tab = st.tabs.get(st.activeTabId);
      if (tab) tab.view.webContents.stopFindInPage('clearSelection');
    }
    layoutActiveTab(st);
    broadcastState(st);
  });

  ipcMain.on('syntax:find-next', (e, { text, forward }) => {
    const st = getStateForEvent(e);
    const tab = st?.tabs.get(st.activeTabId);
    if (!tab || !text) return;
    tab.view.webContents.findInPage(text, { forward: forward !== false });
  });

  ipcMain.on('syntax:set-default-browser', (e) => {
    app.setAsDefaultProtocolClient('http');
    app.setAsDefaultProtocolClient('https');
    if (process.platform === 'win32') {
      shell.openExternal('ms-settings:defaultapps');
    }
    const st = getStateForEvent(e);
    if (st) {
      st.showDefaultBanner = false;
      layoutActiveTab(st);
      broadcastState(st);
    }
  });

  ipcMain.on('syntax:dismiss-default-prompt', (e, remember) => {
    const st = getStateForEvent(e);
    if (remember) {
      settings.defaultPromptDismissed = true;
      writeJson(getDataFile('settings.json'), settings);
    }
    if (st) {
      st.showDefaultBanner = false;
      layoutActiveTab(st);
      broadcastState(st);
    }
  });

  ipcMain.on('syntax:new-window', (_e, isPrivate) => createBrowserWindow(Boolean(isPrivate)));

  ipcMain.handle('syntax:toggle-bookmark', (e) => {
    const st = getStateForEvent(e);
    const tab = st?.tabs.get(st.activeTabId);
    if (!tab || tab.url.startsWith('syntax://')) return bookmarks;
    const idx = bookmarks.findIndex((b) => b.url === tab.url);
    if (idx >= 0) bookmarks.splice(idx, 1);
    else bookmarks.unshift({ title: tab.title || tab.url, url: tab.url });
    writeJson(getDataFile('bookmarks.json'), bookmarks);
    broadcastState(st);
    return bookmarks;
  });

  ipcMain.handle('syntax:remove-bookmark', (_e, url) => {
    bookmarks = bookmarks.filter((b) => b.url !== url);
    writeJson(getDataFile('bookmarks.json'), bookmarks);
    for (const st of windowsState.values()) broadcastState(st);
    return bookmarks;
  });

  ipcMain.handle('syntax:update-settings', (_e, patch) => {
    settings = { ...settings, ...patch };
    writeJson(getDataFile('settings.json'), settings);
    for (const st of windowsState.values()) {
      layoutActiveTab(st);
      broadcastState(st);
    }
    return settings;
  });

  ipcMain.handle('syntax:clear-history', () => {
    historyLog = [];
    writeJson(getDataFile('history.json'), historyLog);
    return true;
  });

  ipcMain.handle('syntax:remove-history-item', (_e, targetTime) => {
    historyLog = historyLog.filter((h) => h.time !== targetTime);
    writeJson(getDataFile('history.json'), historyLog);
    return historyLog;
  });

  ipcMain.handle('syntax:show-download', (_e, savePath) => {
    if (savePath && fs.existsSync(savePath)) shell.showItemInFolder(savePath);
  });

  ipcMain.handle('syntax:suggest', async (_e, query) => {
    const q = String(query || '').trim();
    if (!q || q.startsWith('syntax://') || q.startsWith('http')) return [];
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 1500);
      const res = await fetch(`https://suggestqueries.google.com/complete/search?client=firefox&q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data?.[1]) ? data[1].slice(0, 6) : [];
    } catch {
      return [];
    }
  });

  createBrowserWindow(false, 'syntax://newtab');

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createBrowserWindow(false);
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
