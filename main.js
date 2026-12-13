const { app, BrowserWindow } = require('electron');
const path = require('path');
let win;
function create() {
  win = new BrowserWindow({ width: 1280, height: 800, show: false, autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.ico') });
  win.removeMenu();
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.loadFile(path.join(__dirname, 'index.html'));
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(create);
  app.on('window-all-closed', () => app.quit());
}
