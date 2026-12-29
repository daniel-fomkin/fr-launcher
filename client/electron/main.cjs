const { app, BrowserWindow } = require('electron')

const isPreview = process.argv.includes('--preview')
const appPort = isPreview ? 4173 : 5173
const appUrl = `http://127.0.0.1:${appPort}/auth/login`

function createWindow() {
  const window = new BrowserWindow({
    width: 1200,
    title: "FrLaucnher", 
    height: 800,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })

  window.loadURL(appUrl)
}

app.whenReady().then(() => {
  createWindow()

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
