#!/usr/bin/env python3
"""Build and validate the ASMR.one Work Filter universal extension package."""
from pathlib import Path
import json
import shutil
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parent
VERSION = "2.6.2"
LOCALES = ("en", "zh_CN", "zh_TW", "ja", "ko")
SITE_HOSTS = (
    "asmr.one", "www.asmr.one", "asmr-100.com", "www.asmr-100.com",
    "asmr-200.com", "www.asmr-200.com", "asmr-300.com", "www.asmr-300.com",
)

SHARED = {
    "background.js": ROOT / "src/background.js",
    "i18n.js": ROOT / "src/i18n.js",
    "progress-filters.js": ROOT / "src/progress-filters.js",
    "realtime-review.js": ROOT / "src/realtime-review.js",
    "playlist-config.js": ROOT / "src/playlist-config.js",
    "page-routes.js": ROOT / "src/page-routes.js",
    "page-bridge.js": ROOT / "src/page-bridge.js",
    "filter.css": ROOT / "src/filter.css",
    "popup.css": ROOT / "src/popup.css",
    "popup.html": ROOT / "popup.html",
    "popup.js": ROOT / "popup.js",
}
REQUIRED = (
    "manifest.json", "background.js", "content.js", "i18n.js", "progress-filters.js",
    "realtime-review.js", "playlist-config.js", "page-routes.js", "page-bridge.js",
    "filter.css", "popup.css", "popup.html", "popup.js",
    *[f"_locales/{locale}/messages.json" for locale in LOCALES],
    "icons/icon16.png", "icons/icon32.png", "icons/icon48.png", "icons/icon128.png",
)


def read_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> None:
    manifest = read_json(ROOT / "manifest.json")
    if manifest.get("manifest_version") != 3 or manifest.get("version") != VERSION:
        raise ValueError(f"manifest.json must be Manifest V3 version {VERSION}")
    if manifest.get("default_locale") != "en":
        raise ValueError("default_locale must remain en")
    commands = manifest.get("commands", {})
    if set(commands) != {"force-refresh-filter-list", "toggle-same-rj"}:
        raise ValueError("Only the two requested keyboard commands should be declared")
    for host in SITE_HOSTS:
        if f"https://{host}/*" not in manifest.get("host_permissions", []):
            raise ValueError(f"Missing host permission: {host}")

    for source in [ROOT / "src/content.js", *SHARED.values()]:
        if not source.is_file():
            raise FileNotFoundError(source.relative_to(ROOT))

    output = ROOT / "build" / f"asmrone-filter-v{VERSION}-universal"
    dist = ROOT / "dist"
    shutil.rmtree(output.parent, ignore_errors=True)
    output.mkdir(parents=True)
    dist.mkdir(exist_ok=True)

    (output / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (output / "content.js").write_text((ROOT / "src/content.js").read_text(encoding="utf-8").rstrip() + "\n", encoding="utf-8")
    for filename, source in SHARED.items():
        shutil.copyfile(source, output / filename)
    shutil.copytree(ROOT / "_locales", output / "_locales")
    shutil.copytree(ROOT / "icons", output / "icons")

    for locale in LOCALES:
        messages = read_json(output / "_locales" / locale / "messages.json")
        for key in ("extName", "extDescription", "commandForceRefresh", "commandToggleSameRj"):
            if not messages.get(key, {}).get("message"):
                raise ValueError(f"Missing {key} in {locale}")

    for filename in ("background.js", "content.js", "i18n.js", "progress-filters.js", "realtime-review.js", "playlist-config.js", "page-routes.js", "page-bridge.js", "popup.js"):
        subprocess.run(["node", "--check", str(output / filename)], check=True)

    css = (output / "filter.css").read_text(encoding="utf-8")
    content = (output / "content.js").read_text(encoding="utf-8")
    if '[data-asmrf-v24-hidden="1"]' not in css or "data-asmrf-v24-hidden" not in content:
        raise ValueError("The work-card hide marker and CSS must remain paired")
    if "Beta 3" in content or "loadingFoot" in content:
        raise ValueError("A beta label or obsolete loading footer leaked into the official build")

    missing = [name for name in REQUIRED if not (output / name).is_file()]
    if missing:
        raise RuntimeError("Missing package files: " + ", ".join(missing))

    zip_path = dist / f"asmrone-filter-v{VERSION}-universal.zip"
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for file in sorted(output.rglob("*")):
            if file.is_file():
                archive.write(file, arcname=file.relative_to(output).as_posix())
    with zipfile.ZipFile(zip_path) as archive:
        if archive.testzip():
            raise RuntimeError("ZIP integrity check failed")
        names = set(archive.namelist())
        missing_zip = set(REQUIRED) - names
        if missing_zip:
            raise RuntimeError("ZIP is missing: " + ", ".join(sorted(missing_zip)))
        zipped_manifest = json.loads(archive.read("manifest.json").decode("utf-8"))
        if zipped_manifest.get("version") != VERSION:
            raise RuntimeError("Wrong extension version inside ZIP")

    tests = sorted((ROOT / "tests").glob("*.test.cjs"))
    if tests:
        subprocess.run(["node", "--test", *[str(test) for test in tests]], check=True)
    print(f"Built {zip_path.relative_to(ROOT)} ({zip_path.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
