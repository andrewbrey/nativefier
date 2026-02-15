const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('loginAPI', {
  sendCredentials: (username, password) => {
    ipcRenderer.send('login-message', [username, password]);
  },
});
