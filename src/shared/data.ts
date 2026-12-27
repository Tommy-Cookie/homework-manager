import { app, BrowserWindow } from "electron";
import constants from "node:constants";
import { randomUUID } from "node:crypto";
import { access, mkdir, rm } from "node:fs/promises";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { testSensitive } from "../locale/resources";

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
    content: DataContent;
}

export type DataContent = { name: string; list: string[] }[];
export type EditDataContent = { name: string; id: number; text: string }[];

interface DataFile {
    version: number;
    date: string;
    entries: DataContent;
}

interface SerialFile {
    version: number;
    entries: SerialEntries;
}

type SerialEntries = Record<string, SerialEntry>;

export const dataDir = app.isPackaged
    ? join(app.getPath("userData"), "data")
    : join(app.getAppPath(), "data");
export const serialFilePath = join(dataDir, "serial.json");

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
    const file = await readJson<SerialFile>(serialFilePath);
    if (file === null) return null;
    if (file.version !== serialFileVersion) return null;
    return file.entries;
}

async function writeSerialFile(data: SerialEntries) {
    await writeFile(
        serialFilePath,
        JSON.stringify({
            version: serialFileVersion,
            entries: data
        } satisfies SerialFile)
    );
}

export async function listEntries(): Promise<CardEntry[] | null> {
    const serial = await readSerialFile();
    if (serial === null) return null;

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

    const count = raw.entries.reduce((acc, curr) => acc + curr.list.length, 0);

    const result: DataEntry = {
        date: raw.date,
        serial: serial,
        numItems: count,
        content: raw.entries
    };
    return result;
}

export async function writeData(
    data: DataEntry,
    override: boolean
): Promise<number> {
    const serialFile = await readSerialFile();
    if (serialFile === null) return -1;

    if (!override && data.date in serialFile) return 1;

    let sensitive = false;
    for (const e of data.content) {
        sensitive ||= testSensitive(e.name);
        sensitive ||= e.list.reduce(
            (acc, curr) => (acc ? acc : testSensitive(curr)),
            false
        );
    }

    if (sensitive) return 2;

    await writeFile(
        join(dataDir, `${data.serial}.json`),
        JSON.stringify({
            version: dataFileVersion,
            date: data.date,
            entries: data.content
        })
    );

    serialFile[data.date] = { serial: data.serial, numItems: data.numItems };
    await writeSerialFile(serialFile);

    broadcast(data.serial);
    return 0;
}

export async function deleteData(serial: string): Promise<number> {
    rm(join(dataDir, `${serial}.json`));

    const serialFile = await readSerialFile();
    if (serialFile === null) return -1;

    for (const [k, v] of Object.entries(serialFile)) {
        if (v.serial === serial) delete serialFile[k];
    }
    await writeSerialFile(serialFile);

    broadcast(serial);
    return 0;
}

export async function ensureDataDir() {
    await mkdir(dataDir, { recursive: true });

    try {
        await access(serialFilePath, constants.F_OK);
    } catch {
        const emptyFile: SerialFile = {
            version: serialFileVersion,
            entries: {}
        };
        await writeFile(serialFilePath, JSON.stringify(emptyFile));
    }
}

export async function isDateExists(date: string) {
    const serial = await readSerialFile();
    if (serial === null) return true;

    return date in serial;
}

export function newSerial() {
    return randomUUID();
}

function broadcast(serial: string) {
    for (const win of BrowserWindow.getAllWindows()) {
        if (!win.isDestroyed()) win.webContents.send("data:changed", serial);
    }
}
