import { app, BrowserWindow, ipcMain, Menu } from "electron";
import path from "node:path";
import started from "electron-squirrel-startup";
import {
    DataEntry,
    deleteData,
    ensureDataDir,
    isDateExists,
    listEntries,
    newSerial,
    readData,
    writeData
} from "./shared/data";
import {
    MessageBoxConfig,
    prewarmMessageBox,
    showMessageBox
} from "./msgbox/msgbox";

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
    app.quit();
}

const iconPath = path.join(process.resourcesPath, "icon.ico");

const createWindow = () => {
    // Create the browser window.
    const mainWindow = new BrowserWindow({
        width: 500,
        height: 600,
        icon: iconPath,
        webPreferences: {
            preload: path.join(__dirname, "preload.cjs"),
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true
        }
    });

    // and load the index.html of the app.
    if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
        mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
    } else {
        mainWindow.loadFile(
            path.join(
                __dirname,
                `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`
            )
        );
    }

    // Open the DevTools.
    if (!app.isPackaged) mainWindow.webContents.openDevTools();
};

async function installReactDevTools() {
    const { default: installExtension, REACT_DEVELOPER_TOOLS } =
        await import("electron-devtools-installer");

    await installExtension(REACT_DEVELOPER_TOOLS, {
        loadExtensionOptions: {
            allowFileAccess: true
        }
    });
}

export type WindowIds = "main" | "settings" | "new" | "edit" | "open";

const windows = new Map<string, BrowserWindow>();

export interface OpenWindowOptions {
    width?: number;
    height?: number;
}

function openWindow(
    key: WindowIds,
    params?: Record<string, string>,
    options: OpenWindowOptions = {}
) {
    const id = params ? `${key}:${JSON.stringify(params)}` : key;

    const exsiting = windows.get(id);
    if (exsiting && !exsiting.isDestroyed()) {
        exsiting.focus();
        return;
    }

    const win = new BrowserWindow({
        width: options.width ?? 500,
        height: options.height ?? 600,
        icon: iconPath,
        webPreferences: {
            preload: path.join(__dirname, "preload.cjs"),
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true
        }
    });

    windows.set(id, win);
    const webId = win.webContents.id;
    win.on("closed", () => {
        shouldPopup.delete(webId);
        attached.delete(webId);
        windows.delete(id);
    });

    const query: Record<string, string> = { win: key };
    for (const [k, v] of Object.entries(params ?? {})) {
        query[k] = `${v}`;
    }

    if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
        const url = new URL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
        for (const [k, v] of Object.entries(query)) url.searchParams.set(k, v);
        win.loadURL(url.toString());
    } else {
        win.loadFile(
            path.join(
                __dirname,
                `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`
            ),
            { query }
        );
    }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(async () => {
    if (!app.isPackaged) await installReactDevTools();
    if (app.isPackaged) Menu.setApplicationMenu(null);

    await ensureDataDir();
    createWindow();

    // On OS X it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.

const shouldPopup: Set<number> = new Set();
const attached: Set<number> = new Set();

ipcMain.handle("data:list", () => listEntries());
ipcMain.handle("data:read", (_, serial: string) => readData(serial));
ipcMain.handle("data:write", (_, content: DataEntry, override: boolean) =>
    writeData(content, override)
);
ipcMain.handle("data:delete", (_, serial: string) => deleteData(serial));
ipcMain.handle("data:ns", (_) => newSerial());
ipcMain.handle("data:exist", (_, date: string) => isDateExists(date));

ipcMain.on("window:open", (_, id: WindowIds, params?: Record<string, string>) =>
    openWindow(id, params)
);
ipcMain.on("window:destory", (e) => {
    const win = BrowserWindow.fromWebContents(e.sender)!;
    win.destroy();
});
ipcMain.on(
    "window:attach-close-opt",
    (e, config: MessageBoxConfig, closeId: number) => {
        const win = BrowserWindow.fromWebContents(e.sender)!;

        if (attached.has(win.webContents.id)) return;
        attached.add(win.webContents.id);

        BrowserWindow.fromWebContents(e.sender)?.on("close", async (e) => {
            if (!shouldPopup.has(win.webContents.id)) return;

            e.preventDefault();

            prewarmMessageBox(win);
            const response = await showMessageBox(win, config);
            if (response === closeId) {
                win.destroy();
            }
        });
    }
);
ipcMain.handle("window:message", async (e, config: MessageBoxConfig) => {
    const win = BrowserWindow.fromWebContents(e.sender)!;
    prewarmMessageBox(win);
    return await showMessageBox(win, config);
});
ipcMain.on("window:setpop", (e) => {
    const win = BrowserWindow.fromWebContents(e.sender)!;
    shouldPopup.add(win.webContents.id);
});
ipcMain.on("window:prewarm", (e) => {
    const win = BrowserWindow.fromWebContents(e.sender)!;
    prewarmMessageBox(win);
});
ipcMain.handle("window:version", (_) => app.getVersion());
