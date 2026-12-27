import { BrowserWindow, ipcMain } from "electron";
import { join } from "node:path";

interface MessageBox {
    win: BrowserWindow;
    resolve: ((index: number) => void) | null;
}

const iconPath = join(process.resourcesPath, "ques.ico");
const boxes: Map<number, MessageBox> = new Map();

export function createMessageBoxFor(parent: BrowserWindow): MessageBox {
    const win = new BrowserWindow({
        width: 350,
        show: false,
        resizable: false,
        fullscreenable: false,
        skipTaskbar: true,
        minimizable: false,
        maximizable: false,
        modal: true,
        parent,
        icon: iconPath,
        webPreferences: {
            preload: join(__dirname, "msgbox-preload.cjs"),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true
        }
    });

    if (MESSAGE_BOX_VITE_DEV_SERVER_URL) {
        win.loadURL(`${MESSAGE_BOX_VITE_DEV_SERVER_URL}/src/msgbox/box.html`);
    } else {
        win.loadFile(
            join(
                __dirname,
                `../renderer/${MESSAGE_BOX_VITE_NAME}/src/msgbox/box.html`
            )
        );
    }

    const box: MessageBox = { win, resolve: null };

    win.on("close", (e) => {
        if (box.resolve) {
            e.preventDefault();
            win.hide();
            const r = box.resolve;
            box.resolve = null;
            r(-1);
        }
    });

    const webId = win.webContents.id;
    parent.once("closed", () => {
        boxes.delete(webId);
        win.destroy();
    });

    return box;
}

export function prewarmMessageBox(parent: BrowserWindow) {
    const id = parent.webContents.id;
    if (!boxes.has(id)) boxes.set(id, createMessageBoxFor(parent));
}

export interface MessageBoxConfig {
    title: string;
    message: string;
    buttons: string[];
    defaultId: number;
}

export function showMessageBox(
    parent: BrowserWindow,
    config: MessageBoxConfig
): Promise<number> {
    prewarmMessageBox(parent);
    const box = boxes.get(parent.webContents.id)!;

    return new Promise((resolve) => {
        box.resolve = resolve;

        const send = () => box.win.webContents.send("msgbox:setup", config);

        if (box.win.webContents.isLoading())
            box.win.webContents.once("did-finish-load", send);
        else send();
    });
}

ipcMain.on("msgbox:respond", (e, index: number) => {
    const win = BrowserWindow.fromWebContents(e.sender);
    if (!win || win.isDestroyed()) return;
    win.hide();

    for (const box of boxes.values()) {
        if (box.win === win && box.resolve) {
            const r = box.resolve;
            box.resolve = null;
            r(index);
            break;
        }
    }
});

ipcMain.on("msgbox:resize", (e, height: number) => {
    const win = BrowserWindow.fromWebContents(e.sender);
    if (!win || win.isDestroyed()) return;

    const [w] = win.getContentSize();
    win.setContentSize(w, height);

    const parent = win.getParentWindow();
    if (parent && !parent.isDestroyed()) {
        const [px, py] = parent.getPosition();
        const [pw, ph] = parent.getSize();
        const [dw, dh] = win.getSize();

        win.setPosition(
            Math.round(px + (pw - dw) / 2),
            Math.round(py + (ph - dh) / 2),
            false
        );
    }

    if (!win.isVisible()) {
        win.show();
        win.focus();
    }
});
