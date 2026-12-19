// oxlint-disable eslint-plugin-unicorn/no-empty-file
// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from "electron";
import { DataEntry } from "./shared/data";

contextBridge.exposeInMainWorld("api", {
    listEntries: () => ipcRenderer.invoke("data:list"),
    readData: (serial: string) => ipcRenderer.invoke("data:read", serial),
    writeData: (date: string, serial: string, ctx: DataEntry) =>
        ipcRenderer.invoke("data:write", date, serial, ctx)
});
