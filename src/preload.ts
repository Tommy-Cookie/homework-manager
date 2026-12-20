// oxlint-disable eslint-plugin-unicorn/no-empty-file
// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from "electron";
import { DataEntry, newSerial } from "./shared/data";
import { WindowIds } from "./main";

contextBridge.exposeInMainWorld("api", {
    listEntries: () => ipcRenderer.invoke("data:list"),
    readData: (serial: string) => ipcRenderer.invoke("data:read", serial),
    writeData: (content: DataEntry) =>
        ipcRenderer.invoke("data:write", content),
    openWindow: (id: WindowIds, params?: Record<string, string>) =>
        ipcRenderer.invoke("window:open", id, params),
    onDataChanged: (cb: (serial: string) => void) => {
        const listener = (_: any, serial: string) => cb(serial);
        ipcRenderer.on("data:changed", listener);
        return () => ipcRenderer.removeListener("data:changed", listener);
    },
    newSerial: () => ipcRenderer.invoke("data:ns")
});
