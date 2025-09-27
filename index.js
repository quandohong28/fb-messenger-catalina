const { app, BrowserWindow, session } = require('electron');
const path = require('path');

function createWindow() {
	const win = new BrowserWindow({
		width: 500,
		height: 700,
		resizable: false,
		icon: path.join(__dirname, 'assets/icon.icns'),
		title: "Messenger",
		webPreferences: {
			nodeIntegration: false,
			contextIsolation: true
		}
	});

	win.loadURL('https://messenger.com');

	win.on('page-title-updated', (e) => {
		e.preventDefault();
		win.setTitle("Messenger");
	});

	win.webContents.setWindowOpenHandler(({ url }) => {
		return {
			action: 'allow',
			overrideBrowserWindowOptions: {
				width: 400,
				height: 600,
				title: "Messenger Call",
				webPreferences: {
					nodeIntegration: false,
					contextIsolation: true,
				}
			}
		};
	});
}

app.whenReady().then(createWindow);

app.whenReady().then(() => {
	session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => {
		if (permission === 'media') {
			cb(true);
		} else {
			cb(false);
		}
	});
});
