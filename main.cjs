// Electron main process (CommonJS)
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const { generateThumbnail } = require('./imageProcessor.cjs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    },
    fullscreen: true
  });

  if (process.env.NODE_ENV === 'development') {
    win.loadURL('http://localhost:5173');
  } else {
    win.loadFile(path.join(__dirname, 'dist', 'index.html'));
  }
}

const db = require('./db.cjs');

app.whenReady().then(() => {
  // Test DB: insert and fetch a dummy record
  db.insertDummyPerson('Ada Lovelace');
  const people = db.fetchAllPersons();
  console.log('DB test:', people);
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

ipcMain.handle('add-person', async (event, name, photoBuffer, photoName) => {
  // Save photo to /data/media
  const mediaDir = path.join(__dirname, 'data', 'media');
  if (!fs.existsSync(mediaDir)) fs.mkdirSync(mediaDir, { recursive: true });
  const photoPath = path.join(mediaDir, photoName);
  fs.writeFileSync(photoPath, Buffer.from(photoBuffer));
  // Generate thumbnail
  const thumbPath = path.join(mediaDir, 'thumb_' + photoName);
  await generateThumbnail(photoPath, thumbPath);
  // Insert person in DB (store photo filename)
  db.insertPersonWithPhoto(name, photoName);
  return { success: true };
});

ipcMain.handle('get-all-persons', async () => {
  return db.fetchAllPersons();
});
