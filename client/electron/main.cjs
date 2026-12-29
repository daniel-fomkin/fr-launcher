const { app, BrowserWindow, ipcMain, safeStorage } = require('electron')
const path = require('path')
const fs = require('node:fs');

const isPreview = process.argv.includes('--preview')
const appPort = isPreview ? 4173 : 5173
const appUrl = `http://127.0.0.1:${appPort}/auth/login`

let accessToken = null;

function setAccessToken(token) {
    accessToken = token;
}

function getAccessToken(){
  return accessToken;
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1200,
    title: "FrLaucnher",
    height: 800,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    },
  })

  window.loadURL(appUrl);

  window.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})


const tokenPath = path.join(
  app.getPath("userData"),
  'auth.dat'
);

async function saveRefreshToken(token) {
  if (!(await safeStorage.isAsyncEncryptionAvailable())) {
    throw new Error("Encryption not available");
  }

  const encrypted = await safeStorage.encryptStringAsync(token);
  fs.writeFileSync(tokenPath, encrypted);
}

async function getToken() {
  if (!fs.existsSync(tokenPath)) {
    return null;
  }

  if (!(await safeStorage.isAsyncEncryptionAvailable())) {
    throw new Error('Encryption unavailable');
  }

  const encrypted = fs.readFileSync(tokenPath);
  return await safeStorage.decryptStringAsync(encrypted);
}


ipcMain.handle("auth:save-token", async (_, token) => {
  await saveRefreshToken(token);
  return true;
})

ipcMain.handle("auth:get-token", async () => {
  return await getToken();
})

ipcMain.handle("auth:get-access", () => getAccessToken());
ipcMain.handle("auth:save-acess", (_, token) => setAccessToken(token));

