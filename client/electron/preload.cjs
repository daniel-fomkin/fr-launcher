const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('auth', {
    saveToken: (token) =>
        ipcRenderer.invoke('auth:save-token', token),

    getToken: () =>
        ipcRenderer.invoke('auth:get-token'),

    saveAccess: (token) => 
        ipcRenderer.invoke("auth:save-acess", token),

    getAccess: () => 
        ipcRenderer.invoke("auth:get-access"),
});