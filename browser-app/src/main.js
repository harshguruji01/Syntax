const { app, BrowserWindow, WebContentsView, ipcMain, session, shell, Menu } = require('electron');
const path = require('node:path');
const fs = require('node:fs');

const TOP_CHROME_HEIGHT = 92;

const SEARCH_ENGINES = {
  google: { name: 'Google', url: 'https://www.google.com/search?q=' },
  duckduckgo: { name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
  bing: { name: 'Bing', url: 'https://www.bing.com/search?q=' },
  brave: { name: 'Brave Search', url: 'https://search.brave.com/search?q=' }
};

const TRACKER_DOMAINS = [
  'doubleclick.net',
  'googlesyndication.com',
  'googleadservices.com',
  'google-analytics.com',
  'googletagmanager.com',
  'connect.facebook.net',
  'scorecardresearch.com',
  'taboola.com',
  'outbrain.com',
  'adnxs.com',
  'criteo.com',
  'hotjar.com',
  'mixpanel.com',
  'segment.io',
  'amplitude.com'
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
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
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
  homepage: 'syntax://newtab'
};
let bookmarks = [];
let historyLog = [];
let downloadsLog = [];

const windowsState = new Map(); // winId -> { win, isPrivate, tabs: Map, activeTabId, nextTabId }

function resolveInputToTarget(rawInput) {
  const input = String(rawInput || '').trim();
  if (!input) return { targetUrl: internalFileUrl('newtab'), displayUrl: 'syntax://newtab' };

  if (input.startsWith('syntax://')) {
    const slug = input.replace(/^syntax:\/\//, '').split(/[/?#]/)[0].toLowerCase() || 'newtab';
    if (INTERNAL_PAGES[slug]) {
      return { targetUrl: internalFileUrl(slug), displayUrl: `syntax://${slug}` };
    }
    return { targetUrl: internalFileUrl('newtab'), displayUrl: 'syntax://newtab' };
  }

  if (/^https?:\/\//i.test(input) || /^file:\/\//i.test(input)) {
    return { targetUrl: input, displayUrl: input };
  }

  // Domain-like input without spaces (e.g. github.com or localhost:8080)
  if (!/\s/.test(input) && (/^localhost(:\d+)?(\/|$)/i.test(input) || /^[a-z0-9-]+(\.[a-z0-9-]+)+(:\d+)?(\/.*)?$/i.test(input))) {
    const scheme = /^localhost/i.test(input) ? 'http://' : 'https://';
    const full = `${scheme}${input}`;
    return { targetUrl: full, displayUrl: full };
  }

  const engine = SEARCH_ENGINES[settings.searchEngine] || SEARCH_ENGINES.google;
  const searchUrl = `${engine.url}${encodeURIComponent(input)}`;
  return { targetUrl: searchUrl, displayUrl: searchUrl };
}

function internalFileUrl(slug) {
  const fileName = INTERNAL_PAGES[slug] || INTERNAL_PAGES.newtab;
  const fullPath = path.join(__dirname, 'renderer', 'internals', fileName);
  return `file://${fullPath.replace(/\\/g, '/')}`;
}

function fileUrlToSyntax(url) {
  if (!url || !url.startsWith('file://')) return url;
  const match = url.match(/\/internals\/([a-z]+)\.html/i);
  if (match && INTERNAL_PAGES[match[1]]) {
    return `syntax://${match[1]}`;
  }
  return url;
}

function createBrowserWindow(isPrivate = false, initialUrl = 'syntax://newtab') {
  Menu.setApplicationMenu(null);

  const win = new BrowserWindow({
    width: 1280,
    height: 820,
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

  const state = {
    win,
    isPrivate,
    tabs: new Map(),
    activeTabId: null,
    nextTabId: 1
  };
  windowsState.set(win.id, state);

  win.loadFile(path.join(__dirname, 'renderer', 'chrome.html'));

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

function layoutActiveTab(state) {
  if (!state || state.win.isDestroyed()) return;
  const [w, h] = state.win.getContentSize();
  for (const [id, tab] of state.tabs.entries()) {
    if (id === state.activeTabId) {
      tab.view.setBounds({ x: 0, y: TOP_CHROME_HEIGHT, width: w, height: Math.max(100, h - TOP_CHROME_HEIGHT) });
      tab.view.setVisible(true);
    } else {
      tab.view.setVisible(false);
    }
  }
}

function createTab(state, rawUrl = 'syntax://newtab', activate = true) {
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
    canGoBack: false,
    canGoForward: false
  };
  state.tabs.set(id, tab);

  const wc = view.webContents;

  // Open target=_blank links as new tabs in the same window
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
        writeJson(getDataFile('history.json'), historyLog);
      } else {
        historyLog[0].time = Date.now();
        writeJson(getDataFile('history.json'), historyLog);
      }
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

  wc.on('before-input-event', (_e, input) => {
    if (input.type === 'keyDown' && input.key === 'F12') {
      if (wc.isDevToolsOpened()) wc.closeDevTools();
      else wc.openDevTools({ mode: 'detach' });
    }
  });

  wc.loadURL(targetUrl);

  if (activate) {
    state.activeTabId = id;
    layoutActiveTab(state);
  }
  broadcastState(state);
  return id;
}

function broadcastState(state) {
  if (!state || state.win.isDestroyed()) return;
  const tabsList = Array.from(state.tabs.values()).map((t) => ({
    id: t.id,
    title: t.title,
    url: t.url,
    favicon: t.favicon,
    loading: t.loading,
    blockedCount: t.blockedCount,
    canGoBack: t.canGoBack,
    canGoForward: t.canGoForward
  }));
  state.win.webContents.send('syntax:state', {
    isPrivate: state.isPrivate,
    activeTabId: state.activeTabId,
    tabs: tabsList,
    settings,
    bookmarks
  });
}

function getStateForEvent(event) {
  const senderWin = BrowserWindow.fromWebContents(event.sender);
  if (senderWin && windowsState.has(senderWin.id)) {
    return windowsState.get(senderWin.id);
  }
  for (const st of windowsState.values()) {
    for (const tab of st.tabs.values()) {
      if (tab.view.webContents.id === event.sender.id) return st;
    }
  }
  return null;
}

function setupPrivacyAndDownloads(sess) {
  // Syntax Shield: block known tracker domains when enabled
  sess.webRequest.onBeforeRequest((details, callback) => {
    if (!settings.shieldEnabled) return callback({ cancel: false });
    const url = details.url.toLowerCase();
    if (url.startsWith('file://') || url.startsWith('devtools://')) {
      return callback({ cancel: false });
    }
    const isTracker = TRACKER_DOMAINS.some((dom) => url.includes(dom));
    if (isTracker && details.resourceType !== 'mainFrame') {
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
    callback({ cancel: false });
  });

  // Download Manager
  sess.on('will-download', (_event, item) => {
    const dlId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const entry = {
      id: dlId,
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
    { title: 'Syntax Browser Portal', url: 'https://syntax.webguruji.online/' },
    { title: 'HarshGuruJi Hub', url: 'https://webguruji.online/' }
  ]);
  historyLog = readJson(getDataFile('history.json'), []);
  downloadsLog = readJson(getDataFile('downloads.json'), []);

  setupPrivacyAndDownloads(session.fromPartition('persist:syntax-default'));
  setupPrivacyAndDownloads(session.fromPartition('temp-syntax-private'));

  // IPC Handlers
  ipcMain.handle('syntax:get-state', (e) => {
    const st = getStateForEvent(e);
    return {
      isPrivate: st?.isPrivate || false,
      settings,
      bookmarks,
      history: historyLog,
      downloads: downloadsLog,
      searchEngines: SEARCH_ENGINES,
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
    if (!st || !st.tabs.has(tabId)) return;
    const tab = st.tabs.get(tabId);
    st.win.contentView.removeChildView(tab.view);
    try { tab.view.webContents.close(); } catch { /* ignore */ }
    st.tabs.delete(tabId);

    if (st.tabs.size === 0) {
      createTab(st, 'syntax://newtab', true);
    } else if (st.activeTabId === tabId) {
      const remaining = Array.from(st.tabs.keys());
      st.activeTabId = remaining[remaining.length - 1];
      layoutActiveTab(st);
    }
    broadcastState(st);
  });

  ipcMain.on('syntax:navigate', (e, rawInput) => {
    const st = getStateForEvent(e);
    if (!st) return;
    const tab = st.tabs.get(st.activeTabId);
    if (!tab) return;
    const { targetUrl } = resolveInputToTarget(rawInput);
    tab.view.webContents.loadURL(targetUrl);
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
    else if (action === 'devtools') {
      if (wc.isDevToolsOpened()) wc.closeDevTools();
      else wc.openDevTools({ mode: 'detach' });
    }
  });

  ipcMain.on('syntax:new-window', (_e, isPrivate) => {
    createBrowserWindow(Boolean(isPrivate));
  });

  ipcMain.handle('syntax:toggle-bookmark', (e) => {
    const st = getStateForEvent(e);
    const tab = st?.tabs.get(st.activeTabId);
    if (!tab || tab.url.startsWith('syntax://')) return bookmarks;
    const existsIdx = bookmarks.findIndex((b) => b.url === tab.url);
    if (existsIdx >= 0) bookmarks.splice(existsIdx, 1);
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
    for (const st of windowsState.values()) broadcastState(st);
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
