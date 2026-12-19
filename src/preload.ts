// oxlint-disable eslint-plugin-unicorn/no-empty-file
// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from "electron";
import { DataEntry } from "./shared/data";
import { WindowIds } from "./main";

contextBridge.exposeInMainWorld("api", {
    listEntries: () => ipcRenderer.invoke("data:list"),
    readData: (serial: string) => ipcRenderer.invoke("data:read", serial),
    writeData: (date: string, serial: string, ctx: DataEntry) =>
        ipcRenderer.invoke("data:write", date, serial, ctx),
    openWindow: (id: WindowIds, params?: Record<string, string>) =>
        ipcRenderer.invoke("window:open", id, params)
});
