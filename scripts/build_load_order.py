import argparse
import datetime
import json
import re
import struct
import sys
from pathlib import Path

NEXUS_GAMES = {
    "skyrimse": "skyrimspecialedition",
    "skyrim": "skyrim",
    "enderal": "enderal",
    "enderalse": "enderalspecialedition",
}
PLUGIN_EXTENSIONS = {".esp", ".esm", ".esl"}
META_KEYS = {"modid", "version", "repository", "url", "hasCustomURL", "gameName"}


def read_lines(path):
    text = path.read_text(encoding="utf-8-sig", errors="replace")
    return [line.rstrip("\r") for line in text.split("\n") if line.strip() and not line.startswith("#")]


def read_meta(mod_dir):
    meta = {}
    path = mod_dir / "meta.ini"
    if not path.is_file():
        return meta
    section = ""
    with path.open(encoding="utf-8-sig", errors="replace") as handle:
        for line in handle:
            line = line.rstrip("\r\n")
            if line.startswith("["):
                section = line
                continue
            if section != "[General]" or "=" not in line:
                continue
            key, value = line.split("=", 1)
            if key in META_KEYS:
                meta[key] = value.strip().strip('"')
    return meta


def mod_url(meta):
    url = meta.get("url", "")
    if meta.get("hasCustomURL") == "true" and re.match(r"https?://", url):
        return url
    mod_id = meta.get("modid", "")
    if mod_id.isdigit() and int(mod_id) > 0 and meta.get("repository", "") in ("Nexus", ""):
        game = meta.get("gameName", "SkyrimSE").lower()
        return f"https://www.nexusmods.com/{NEXUS_GAMES.get(game, game)}/mods/{mod_id}"
    return ""


def plugin_files(folder):
    if not folder.is_dir():
        return {}
    return {entry.name.lower(): entry for entry in folder.iterdir()
            if entry.suffix.lower() in PLUGIN_EXTENSIONS and entry.is_file()}


def is_light(path, name):
    if name.lower().endswith(".esl"):
        return True
    if path is None:
        return False
    with path.open("rb") as handle:
        header = handle.read(12)
    if len(header) < 12 or header[:4] != b"TES4":
        return False
    return bool(struct.unpack("<I", header[8:12])[0] & 0x200)


def main():
    parser = argparse.ArgumentParser(description="Rebuild assets/load-order.json from an MO2 instance.")
    parser.add_argument("instance", type=Path, help="MO2 instance folder")
    parser.add_argument("--profile", help="profile name, needed when the instance has several")
    parser.add_argument("--data", type=Path, help="game Data folder, default <instance>/Stock Game/Data")
    parser.add_argument("--version", help="list version, default taken from the Version separator")
    parser.add_argument("--date", default=datetime.date.today().isoformat())
    parser.add_argument("--out", type=Path,
                        default=Path(__file__).resolve().parent.parent / "assets" / "load-order.json")
    args = parser.parse_args()

    profiles = [entry for entry in (args.instance / "profiles").iterdir() if entry.is_dir()]
    if args.profile:
        profile = args.instance / "profiles" / args.profile
    elif len(profiles) == 1:
        profile = profiles[0]
    else:
        sys.exit("Several profiles found, pass --profile: " + ", ".join(p.name for p in profiles))
    mods_dir = args.instance / "mods"
    data_dir = args.data or args.instance / "Stock Game" / "Data"

    version = args.version
    sections = []
    flat = []
    owners = dict.fromkeys(plugin_files(data_dir), -1)
    paths = plugin_files(data_dir)
    category = None
    off = 0
    for line in reversed(read_lines(profile / "modlist.txt")):
        state, name = line[0], line[1:]
        if state == "*":
            continue
        if name.endswith("_separator"):
            title = name[:-len("_separator")].strip()
            found = re.fullmatch(r"Version\s+(\S+)", title)
            if found:
                version = version or found.group(1)
                continue
            heading = re.fullmatch(r"-+\s*(.*?)\s*-+", title)
            if heading:
                title = heading.group(1)
                if not title:
                    continue
                if title == title.upper():
                    sections.append({"n": title, "c": []})
                    category = None
                    continue
            if not sections:
                sections.append({"n": "", "c": []})
            category = {"n": title, "m": []}
            sections[-1]["c"].append(category)
            continue
        if category is None:
            if not sections:
                sections.append({"n": "", "c": []})
            category = {"n": "", "m": []}
            sections[-1]["c"].append(category)
        enabled = state == "+"
        meta = read_meta(mods_dir / name)
        category["m"].append([name, meta.get("version", ""), mod_url(meta), 1 if enabled else 0])
        flat.append(category["m"][-1])
        if enabled:
            for key, path in plugin_files(mods_dir / name).items():
                owners[key] = len(flat) - 1
                paths[key] = path
        else:
            off += 1

    for section in sections:
        section["c"] = [c for c in section["c"] if c["m"]]
    sections = [s for s in sections if s["c"]]
    order = {id(mod): index for index, mod in enumerate(m for s in sections for c in s["c"] for m in c["m"])}
    remap = {index: order[id(mod)] for index, mod in enumerate(flat)}

    starred = {line[1:].lower() for line in read_lines(profile / "plugins.txt") if line.startswith("*")}
    listed = {line.lstrip("*").lower() for line in read_lines(profile / "plugins.txt")}
    plugins = []
    full = light = 0
    for name in read_lines(profile / "loadorder.txt"):
        key = name.lower()
        if key not in starred and not (key not in listed and key in paths):
            continue
        if key not in paths:
            print(f"warning: active plugin not found on disk: {name}", file=sys.stderr)
        slim = is_light(paths.get(key), name)
        light += slim
        full += not slim
        owner = owners.get(key, -1)
        plugins.append([name, "l" if slim else "f", remap.get(owner, -1)])

    result = {
        "version": version or "",
        "updated": args.date,
        "counts": {"mods": len(flat) - off, "off": off, "plugins": len(plugins), "full": full, "light": light},
        "sections": sections,
        "plugins": plugins,
    }
    args.out.write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"{args.out.name}: version {result['version']}, {result['counts']}")


if __name__ == "__main__":
    main()
