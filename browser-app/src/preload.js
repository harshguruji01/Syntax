const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('syntaxAPI', {
  getState: () => ipcRenderer.invoke('syntax:get-state'),
  onState: (cb) => ipcRenderer.on('syntax:state', (_e, data) => cb(data)),
  onFocusOmnibox: (cb) => ipcRenderer.on('syntax:focus-omnibox', () => cb()),
  newTab: (url) => ipcRenderer.send('syntax:new-tab', url),
  switchTab: (id) => ipcRenderer.send('syntax:switch-tab', id),
  closeTab: (id) => ipcRenderer.send('syntax:close-tab', id),
  tabAction: (tabId, action) => ipcRenderer.send('syntax:tab-action', { tabId, action }),
  navigate: (url) => ipcRenderer.send('syntax:navigate', url),
  navAction: (action) => ipcRenderer.send('syntax:nav-action', action),
  findToggle: (open) => ipcRenderer.send('syntax:find-toggle', open),
  findNext: (text, forward) => ipcRenderer.send('syntax:find-next', { text, forward }),
  setDefaultBrowser: () => ipcRenderer.send('syntax:set-default-browser'),
  dismissDefaultPrompt: (remember) => ipcRenderer.send('syntax:dismiss-default-prompt', remember),
  newWindow: (isPrivate) => ipcRenderer.send('syntax:new-window', isPrivate),
  toggleBookmark: () => ipcRenderer.invoke('syntax:toggle-bookmark'),
  removeBookmark: (url) => ipcRenderer.invoke('syntax:remove-bookmark', url),
  updateSettings: (patch) => ipcRenderer.invoke('syntax:update-settings', patch),
  clearHistory: () => ipcRenderer.invoke('syntax:clear-history'),
  removeHistoryItem: (time) => ipcRenderer.invoke('syntax:remove-history-item', time),
  showDownload: (savePath) => ipcRenderer.invoke('syntax:show-download', savePath),
  suggest: (q) => ipcRenderer.invoke('syntax:suggest', q)
});
