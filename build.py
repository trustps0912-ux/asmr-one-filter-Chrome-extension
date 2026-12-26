#!/usr/bin/env python3
"""Build the four localized ASMR.one Filter extension ZIP packages."""
from pathlib import Path
import json
import shutil
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parent
LANGUAGES = ("zh-CN", "en", "ja", "ko")
VERSION = "2.3.0"
SOURCE_PARTS = (
    ROOT / "src" / "content.js.part1",
    ROOT / "src" / "content.js.part2",
    ROOT / "src" / "content.js.part3",
)

def main() -> None:
    for part in SOURCE_PARTS:
        if not part.is_file():
            raise FileNotFoundError(f"Missing source chunk: {part.relative_to(ROOT)}")

    content_js = "".join(part.read_text(encoding="utf-8") for part in SOURCE_PARTS)
    build_root = ROOT / "build"
    dist = ROOT / "dist"
    if build_root.exists():
        shutil.rmtree(build_root)
    build_root.mkdir(parents=True)
    dist.mkdir(exist_ok=True)

    for language in LANGUAGES:
        locale = ROOT / "locales" / language
        output = build_root / f"asmrone-filter-v{VERSION}-{language}"
        output.mkdir(parents=True)

        manifest = json.loads((locale / "manifest.json").read_text(encoding="utf-8"))
        if manifest.get("manifest_version") != 3 or manifest.get("version") != VERSION:
            raise ValueError(f"Invalid manifest for {language}")
        (output / "manifest.json").write_text(
            json.dumps(manifest, ensure_ascii=False, indent=2) + "\\n", encoding="utf-8"
        )

        shared_files = {
            "background.js": ROOT / "src" / "background.js",
            "content.js": None,
            "filter.css": ROOT / "src" / "filter.css",
            "popup.css": ROOT / "src" / "popup.css",
        }
        for filename, source in shared_files.items():
            if filename == "content.js":
                (output / filename).write_text(content_js, encoding="utf-8")
            else:
                if source is None or not source.is_file():
                    raise FileNotFoundError(f"Missing shared source: {source}")
                shutil.copyfile(source, output / filename)

        for filename in ("popup.html", "popup.js"):
            source = locale / filename
            if not source.is_file():
                raise FileNotFoundError(f"Missing localized UI: {source.relative_to(ROOT)}")
            shutil.copyfile(source, output / filename)

        for filename in ("background.js", "content.js", "popup.js"):
            subprocess.run(["node", "--check", str(output / filename)], check=True)

        zip_path = dist / f"asmrone-filter-v{VERSION}-{language}.zip"
        with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as archive:
            for file in sorted(output.iterdir()):
                archive.write(file, arcname=f"{output.name}/{file.name}")
        with zipfile.ZipFile(zip_path) as archive:
            bad = archive.testzip()
            if bad:
                raise RuntimeError(f"ZIP validation failed for {zip_path.name}: {bad}")
        print(f"Built {zip_path.relative_to(ROOT)} ({zip_path.stat().st_size:,} bytes)")

if __name__ == "__main__":
    main()
