import psutil
import re
import os
import json
import uuid
from pathlib import Path
from docx import Document

DATA_VERSION = 1

APPDATA = os.environ.get("APPDATA") or ""
# APPDATA = Path("./test").resolve() # debug
APP_NAME = "homework-manager"
DATA_DIR = Path(APPDATA) / APP_NAME / "data"
SERIAL_FILE = DATA_DIR / "serial.json"

def is_app_running():
    return any(p.name().lower() == "homework-manager.exe" for p in psutil.process_iter(["name"]))

def read_text(path: Path):
    with open(path, "rb") as file:
        magic = file.read(4)

    if magic == "PK\x03\x04": # real docx
        doc = Document(str(path))
        return "\n".join(p.text for p in doc.paragraphs)
    else: # fake docx
        return path.read_text(encoding="utf-8", errors="replace")

def read_serial():
    with open(SERIAL_FILE, encoding="utf-8") as file:
        j = json.load(file)
    return j

def create_data(serial: str, data):
    with open(DATA_DIR / f"{serial}.json", "w", encoding="utf-8") as file:
        json.dump(data, file)

def write_serial(serial_data):
    with open(SERIAL_FILE, "w", encoding="utf-8") as file:
        json.dump(serial_data, file)

HEADING_RE = re.compile(r"^(?P<name>[^\s:：]{1,4})\s*[:：]\s*(?P<rest>.*)$")
STRIP_NUMBER = re.compile(r"^\s*(\d+\s*[.,，、]\s*)?(?P<item>.*)$")

def parse_entries(text: str):
    entries: dict[str, list[str]] = {}
    current: str = ""

    for raw in text.splitlines():
        line = raw.strip()
        if not line: continue

        m = HEADING_RE.match(line)
        if m:
            current = m.group("name")
            rest = m.group("rest")
            entries[current] = []
            if rest:
                s = STRIP_NUMBER.match(rest)
                if s:
                    entries[current].append(s.group("item"))
        else:
            s = STRIP_NUMBER.match(line)
            if s:
                entries[current].append(s.group("item"))

    final = []
    for k, v in entries.items():
        final.append({"name": k, "list": v})

    return final

def parse_file(year: int, path: Path):
    date = path.stem.split(".")
    if len(date) != 2:
        print(f"skipping invalid date: {path.stem}")
        return None

    entries = parse_entries(read_text(path))

    date = f"{year}-{date[0]:0>2}-{date[1]:0>2}"
    print(f"parsed homework {path.stem}, {date=}")
    return {"version": DATA_VERSION, "date": date, "entries": entries}

def new_serial():
    return str(uuid.uuid4())

def parse_directory(year: int, path: Path):
    serial = read_serial()

    for d in path.glob("*.docx"):
        data = parse_file(year, d)
        if not data: continue

        count = 0
        for e in data["entries"]:
            count += len(e["list"])

        s = new_serial()
        serial["entries"][data["date"]] = {"serial": s, "numItems": count}
        create_data(s, data)

    write_serial(serial)

def main():
    if is_app_running():
        print("please close the app before doing imports")
        return

    year = int(input("year: "))
    dir = Path(input("source: ")).resolve()
    parse_directory(year, dir)

if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print("error!")
        print(e)

    input("\n(enter) ")
