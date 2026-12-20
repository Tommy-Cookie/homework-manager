/// <reference types="@electron-forge/plugin-vite/forge-vite-env" />
declare module "*.css";

import type { CardEntry, DataEntry } from "./shared/data";
import type { WindowIds } from "./main";

declare global {
    interface Window {
        api: {
            listEntries: () => Promise<CardEntry[] | null>;
            readData: (serial: string) => Promise<DataEntry | null>;
            writeData: (
                date: string,
                serial: string,
                ctx: DataEntry
            ) => Promise<number>;
            openWindow: (
                id: WindowIds,
                params?: Record<string, string>
            ) => void;
            onDataChanged: (cb: (serial: string) => void) => () => void;
            newSerial: () => string;
        };
    }
}
