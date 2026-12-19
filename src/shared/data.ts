import { app } from "electron";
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
    test: string;
}

interface SerialFile {
    version: number;
    entries: SerialEntries;
}

type SerialEntries = Record<string, SerialEntry>;

export const dataDir = join(app.getAppPath(), "data");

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
    if (file.version !== 1) return null;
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
    return readJson<DataEntry>(join(dataDir, `${serial}.json`));
}

export async function writeData(
    date: string,
    serial: string,
    ctx: DataEntry
): Promise<number> {
    await writeFile(join(dataDir, `${serial}.json`), JSON.stringify(ctx));

    let serialFile = await readSerialFile();
    if (!serialFile) return -1;

    serialFile[date] = { serial, numItems: 3 };
    try {
        await writeFile(
            join(dataDir, "serial.json"),
            JSON.stringify(serialFile)
        );
    } catch {
        return -1;
    }

    return 0;
}
