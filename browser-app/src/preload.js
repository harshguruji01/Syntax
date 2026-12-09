const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('syntaxAPI', {
  getState: () => ipcRenderer.invoke('syntax:get-state'),
  onState: (cb) => ipcRenderer.on('syntax:state', (_e, data) => cb(data)),
  newTab: (url) => ipcRenderer.send('syntax:new-tab', url),
  switchTab: (id) => ipcRenderer.send('syntax:switch-tab', id),
  closeTab: (id) => ipcRenderer.send('syntax:close-tab', id),
  navigate: (url) => ipcRenderer.send('syntax:navigate', url),
  navAction: (action) => ipcRenderer.send('syntax:nav-action', action),
  newWindow: (isPrivate) => ipcRenderer.send('syntax:new-window', isPrivate),
  toggleBookmark: () => ipcRenderer.invoke('syntax:toggle-bookmark'),
  removeBookmark: (url) => ipcRenderer.invoke('syntax:remove-bookmark', url),
  updateSettings: (patch) => ipcRenderer.invoke('syntax:update-settings', patch),
  clearHistory: () => ipcRenderer.invoke('syntax:clear-history'),
  removeHistoryItem: (time) => ipcRenderer.invoke('syntax:remove-history-item', time),
  showDownload: (savePath) => ipcRenderer.invoke('syntax:show-download', savePath),
  suggest: (q) => ipcRenderer.invoke('syntax:suggest', q)
});
