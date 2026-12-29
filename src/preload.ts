// oxlint-disable eslint-plugin-unicorn/no-empty-file
// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, Event, ipcRenderer, MessageBoxOptions } from "electron";
import { DataEntry, deleteData, newSerial } from "./shared/data";
import { WindowIds } from "./main";
import { MessageBoxConfig } from "./msgbox/msgbox";

contextBridge.exposeInMainWorld("api", {
    listEntries: () => ipcRenderer.invoke("data:list"),
    readData: (serial: string) => ipcRenderer.invoke("data:read", serial),
    writeData: (content: DataEntry, override: boolean) =>
        ipcRenderer.invoke("data:write", content, override),
    deleteData: (serial: string) => ipcRenderer.invoke("data:delete", serial),
    openWindow: (id: WindowIds, params?: Record<string, string>) =>
        ipcRenderer.send("window:open", id, params),
    onDataChanged: (cb: (serial: string) => void) => {
        const listener = (_: any, serial: string) => cb(serial);
        ipcRenderer.on("data:changed", listener);
        return () => ipcRenderer.removeListener("data:changed", listener);
    },
    newSerial: () => ipcRenderer.invoke("data:ns"),
    isDateExists: (date: string) => ipcRenderer.invoke("data:exist", date),
    destoryWindow: () => ipcRenderer.send("window:destory"),
    attachCloseMessage: (config: MessageBoxConfig, closeId: number) =>
        ipcRenderer.send("window:attach-close-opt", config, closeId),
    messageBox: (config: MessageBoxConfig) =>
        ipcRenderer.invoke("window:message", config),
    prewarmMessageBox: () => ipcRenderer.send("window:prewarm"),
    setPop: () => ipcRenderer.send("window:setpop"),
    getVersion: () => ipcRenderer.invoke("window:version")
});
