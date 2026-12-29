/// <reference types="@electron-forge/plugin-vite/forge-vite-env" />
declare module "*.css";

import type { CardEntry, DataEntry } from "./shared/data";
import type { OpenWindowOptions, WindowIds } from "./main";
import type { Event, MessageBoxOptions, MessageBoxReturnValue } from "electron";
import { MessageBoxConfig } from "./msgbox/msgbox";

declare global {
    interface Window {
        api: {
            listEntries: () => Promise<CardEntry[] | null>;
            readData: (serial: string) => Promise<DataEntry | null>;
            writeData: (data: DataEntry, override: boolean) => Promise<number>;
            deleteData: (serial: string) => Promise<number>;
            openWindow: (
                id: WindowIds,
                params?: Record<string, string>,
                options: OpenWindowOptions = {}
            ) => Promise<void>;
            onDataChanged: (cb: (serial: string) => void) => () => void;
            newSerial: () => Promise<string>;
            isDateExists: (date: string) => Promise<boolean>;
            destoryWindow: () => Promise<void>;
            attachCloseMessage: (
                config: MessageBoxConfig,
                closeId: number
            ) => Promise<void>;
            messageBox: (config: MessageBoxConfig) => Promise<number>;
            prewarmMessageBox: () => Promise<void>;
            setPop: () => Promise<void>;
            getVersion: () => Promise<string>;
        };
    }
}
