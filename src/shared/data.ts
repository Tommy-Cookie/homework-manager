import { app, BrowserWindow } from "electron";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

interface SerialEntry {
    serial: string;
    numItems: number;
}

export interface CardEntry {
    date: string;
    serial: string;
    numItems: number;
}

export interface DataEntry {
    date: string;
    serial: string;
    numItems: number;
    content: Record<string, string[]>;
}

interface DataFile {
    version: number;
    date: string;
    entries: Record<string, string[]>;
}

interface SerialFile {
    version: number;
    entries: SerialEntries;
}

type SerialEntries = Record<string, SerialEntry>;

export const dataDir = join(app.getAppPath(), "data");
export const serialFileVersion = 1;
export const dataFileVersion = 1;

async function readJson<T>(path: string): Promise<T | null> {
    try {
        return JSON.parse(await readFile(path, "utf-8"));
    } catch {
        return null;
    }
}

async function readSerialFile(): Promise<SerialEntries | null> {
    const file = await readJson<SerialFile>(join(dataDir, "serial.json"));
    if (!file) return null;
    if (file.version !== serialFileVersion) return null;
    return file.entries;
}

export async function listEntries(): Promise<CardEntry[] | null> {
    const serial = await readSerialFile();
    if (!serial) return null;

    return Object.entries(serial)
        .map(([date, { serial, numItems }]) => ({
            date,
            serial,
            numItems
        }))
        .sort((a, b) => b.date.localeCompare(a.date));
}

export async function readData(serial: string): Promise<DataEntry | null> {
    const raw = await readJson<DataFile>(join(dataDir, `${serial}.json`));
    if (!raw) return null;
    if (raw.version !== dataFileVersion) return null;

    let count = 0;
    for (const v of Object.values(raw.entries)) count += v.length;

    const result: DataEntry = {
        date: raw.date,
        serial: serial,
        numItems: count,
        content: raw.entries
    };
    return result;
}

export async function writeData(data: DataEntry): Promise<number> {
    await writeFile(
        join(dataDir, `${data.serial}.json`),
        JSON.stringify({
            version: dataFileVersion,
            date: data.date,
            entries: data.content
        })
    );

    const serialFile = await readSerialFile();
    if (!serialFile) return -1;

    serialFile[data.date] = { serial: data.serial, numItems: data.numItems };
    await writeFile(
        join(dataDir, "serial.json"),
        JSON.stringify({ version: serialFileVersion, entries: serialFile })
    );

    broadcast(data.serial);
    return 0;
}

function broadcast(serial: string) {
    for (const win of BrowserWindow.getAllWindows()) {
        if (!win.isDestroyed()) win.webContents.send("data:changed", serial);
    }
}
