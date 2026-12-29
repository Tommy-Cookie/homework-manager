import os
from pathlib import Path
import zipfile
import shutil
import psutil
import sys

if getattr(sys, "frozen", False):
    APP_DIR = Path(sys.executable).resolve().parent
else:
    APP_DIR = Path(__file__).resolve().parent #/ "test"

CURR = APP_DIR / "curr"
META = APP_DIR / ".updtmeta"
NEW = APP_DIR / "new"
BAK = APP_DIR / "curr-bak"

def is_app_running():
    return any(p.name().lower() == "homework-manager.exe" for p in psutil.process_iter(["name"]))

def into_tuple(ver: str):
    return tuple(map(int, ver.split(".")))

def into_str(ver: tuple[int, ...]):
    return ".".join(map(str, ver))

def current():
    with open(META, "r") as file:
        ver = file.read().strip()
    return ver

def set_current(ver: str):
    with open(META, "w") as file:
        file.write(ver)

def ensure_meta():
    if not os.access(META, os.F_OK):
        set_current("0.0.0")

def find_new_version():
    ver = current()

    best = (0, 0, 0)
    for z in APP_DIR.glob("*.zip"):
        v = into_tuple(z.stem)
        if v > best:
            best = v

    if best == (0, 0, 0) or into_tuple(ver) >= best:
        best = ()
    return into_str(best)

def backup_old():
    if BAK.exists():
        shutil.rmtree(BAK)

    if CURR.exists():
        os.rename(CURR, BAK)

def update(ver: str):
    ZIP_PATH = APP_DIR / f"{ver}.zip"

    if NEW.exists():
        shutil.rmtree(NEW)

    with zipfile.ZipFile(ZIP_PATH) as zf:
        zf.extractall(NEW)

def move_to_curr():
    os.rename(NEW, CURR)

def main():
    ensure_meta()

    if is_app_running():
        print("please close the app before doing an update!")
        return

    version = find_new_version()
    if len(version) == 0:
        print("everything is up to date!")
        return

    update(version)
    backup_old()
    move_to_curr()
    set_current(version)

    return version

if __name__ == "__main__":
    try:
        v = main()
        if v:
            print(f"successfully updated to v{v}!")
    except Exception as e:
        print("error!")
        print(e)

    input("\n(enter) ")
