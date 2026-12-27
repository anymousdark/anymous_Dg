/**
 * Electron main for Device Activity Tracker.
 *
 * Starts the backend server (dist/server.js) and opens a window that loads
 * the web UI served by that server (the React client build is served by the
 * backend from client/build).
 *
 * The backend resolves the client build relative to its own compiled file,
 * so no working-directory setup is needed here.
 */

const { app, BrowserWindow } = require('electron');
const path = require('path');

// App root = the directory that contains this file's parent (the project root).
const appRoot = path.join(__dirname, '..');

// Port used by the backend server (must match the URL loaded in the window).
const port = process.env.PORT || '3001';

// Load the backend server. It is CommonJS and starts listening on `port`
// as soon as it is required (top-level httpServer.listen).
require(path.join(appRoot, 'dist', 'server.js'));

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    title: 'Device Activity Tracker',
  });
  win.loadURL(`http://127.0.0.1:${port}/`);
  win.on('closed', () => app.quit());
});
