import { contextBridge, ipcRenderer } from "electron";
import type { MessageBoxConfig } from "./msgbox/msgbox";

contextBridge.exposeInMainWorld("msgbox", {
    setup: (cb: (config: MessageBoxConfig) => void) =>
        ipcRenderer.on("msgbox:setup", (_, config) => cb(config)),
    respond: (index: number) => ipcRenderer.send("msgbox:respond", index),
    resize: (height: number) => ipcRenderer.send("msgbox:resize", height)
});
