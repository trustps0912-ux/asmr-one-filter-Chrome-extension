#!/usr/bin/env python3
"""Build one universal four-language ASMR.one extension package."""
from pathlib import Path
import json
import shutil
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parent
VERSION = "2.5.0"
SOURCE_PARTS = (
    ROOT / "src" / "content.js.part1",
    ROOT / "src" / "content.js.part2",
    ROOT / "src" / "content.js.part3",
)
REQUIRED_FILES = (
    "manifest.json", "background.js", "content.js", "i18n.js", "playlist-config.js", "page-routes.js", "page-bridge.js",
    "filter.css", "popup.css", "popup.html", "popup.js",
    "_locales/en/messages.json", "_locales/zh_CN/messages.json",
    "_locales/ja/messages.json", "_locales/ko/messages.json", "_locales/zh_TW/messages.json",
    "icons/icon16.png", "icons/icon32.png", "icons/icon48.png", "icons/icon128.png",
)

def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))

def main() -> None:
    for source in SOURCE_PARTS:
        if not source.is_file():
            raise FileNotFoundError(f"Missing content source: {source.relative_to(ROOT)}")

    manifest = load_json(ROOT / "manifest.json")
    if manifest.get("manifest_version") != 3 or manifest.get("version") != VERSION:
        raise ValueError(f"manifest.json must be MV3 version {VERSION}")
    if manifest.get("default_locale") != "en":
        raise ValueError("Manifest default_locale must be en")

    supported_site_hosts = {
        "https://asmr.one/*", "https://www.asmr.one/*",
        "https://asmr-100.com/*", "https://www.asmr-100.com/*",
        "https://asmr-200.com/*", "https://www.asmr-200.com/*",
        "https://asmr-300.com/*", "https://www.asmr-300.com/*",
    }
    missing_site_hosts = supported_site_hosts - set(manifest.get("host_permissions", []))
    if missing_site_hosts:
        raise ValueError("Missing supported site host permissions: " + ", ".join(sorted(missing_site_hosts)))

    output = ROOT / "build" / f"asmrone-filter-v{VERSION}-universal"
    dist = ROOT / "dist"
    if output.parent.exists():
        shutil.rmtree(output.parent)
    output.mkdir(parents=True)
    dist.mkdir(exist_ok=True)

    (output / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    shared = {
        "background.js": ROOT / "src" / "background.js",
        "i18n.js": ROOT / "src" / "i18n.js",
        "playlist-config.js": ROOT / "src" / "playlist-config.js",
        "page-bridge.js": ROOT / "src" / "page-bridge.js",
        "page-routes.js": ROOT / "src" / "page-routes.js",
        "filter.css": ROOT / "src" / "filter.css",
        "popup.css": ROOT / "src" / "popup.css",
        "popup.html": ROOT / "popup.html",
        "popup.js": ROOT / "popup.js",
    }
    for filename, source in shared.items():
        if not source.is_file():
            raise FileNotFoundError(f"Missing shared source: {source.relative_to(ROOT)}")
        shutil.copyfile(source, output / filename)

    content = "\n".join(source.read_text(encoding="utf-8").rstrip() for source in SOURCE_PARTS) + "\n"
    (output / "content.js").write_text(content, encoding="utf-8")
    shutil.copytree(ROOT / "_locales", output / "_locales")
    shutil.copytree(ROOT / "icons", output / "icons")

    for locale in ("en", "zh_CN", "zh_TW", "ja", "ko"):
        messages = load_json(output / "_locales" / locale / "messages.json")
        for key in ("extName", "extDescription"):
            if not messages.get(key, {}).get("message"):
                raise ValueError(f"Missing {key} in _locales/{locale}/messages.json")

    for filename in ("background.js", "i18n.js", "playlist-config.js", "page-routes.js", "page-bridge.js", "content.js", "popup.js"):
        subprocess.run(["node", "--check", str(output / filename)], check=True)

    # Guard against the previous hidden-attribute/CSS version mismatch.
    css = (output / "filter.css").read_text(encoding="utf-8")
    if '[data-asmrf-v24-hidden="1"]' not in css:
        raise ValueError("filter.css must hide data-asmrf-v24-hidden cards")
    if "data-asmrf-v24-hidden" not in content:
        raise ValueError("content.js no longer contains the v2.4 hidden attribute")

    missing = [name for name in REQUIRED_FILES if not (output / name).is_file()]
    if missing:
        raise RuntimeError("Package is missing: " + ", ".join(missing))

    zip_path = dist / f"asmrone-filter-v{VERSION}-universal.zip"
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for file in sorted(output.rglob("*")):
            if file.is_file():
                archive.write(file, arcname=file.relative_to(output).as_posix())

    with zipfile.ZipFile(zip_path) as archive:
        corrupt = archive.testzip()
        if corrupt:
            raise RuntimeError(f"ZIP CRC validation failed: {corrupt}")
        names = set(archive.namelist())
        missing_zip = set(REQUIRED_FILES) - names
        if missing_zip:
            raise RuntimeError("ZIP is missing: " + ", ".join(sorted(missing_zip)))
        zipped_manifest = json.loads(archive.read("manifest.json").decode("utf-8"))
        if zipped_manifest.get("version") != VERSION:
            raise RuntimeError("Wrong version in packaged manifest")

    tests = sorted((ROOT / "tests").glob("*.test.cjs"))
    if tests:
        subprocess.run(["node", "--test", *[str(test) for test in tests]], check=True)

    print(f"Built {zip_path.relative_to(ROOT)} ({zip_path.stat().st_size:,} bytes)")

if __name__ == "__main__":
    main()
