const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('kioskAPI', {
  addPerson: (name, photoBuffer, photoName) =>
    ipcRenderer.invoke('add-person', name, photoBuffer, photoName),
  getAllPersons: () => ipcRenderer.invoke('get-all-persons'),
});

// Preload script for Electron (can be extended for IPC)
window.addEventListener('DOMContentLoaded', () => {
  // Placeholder for future contextBridge APIs
});
