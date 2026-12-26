#!/usr/bin/env python3
"""Build and strictly validate four localized ASMR.one Filter extension ZIP packages."""
from pathlib import Path
import json
import shutil
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parent
LANGUAGES = ("zh-CN", "en", "ja", "ko")
VERSION = "2.4.1"
SOURCE_PARTS = (
    ROOT / "src" / "content.js.part1",
    ROOT / "src" / "content.js.part2",
    ROOT / "src" / "content.js.part3",
)
REQUIRED_FILES = (
    "manifest.json", "background.js", "content.js",
    "filter.css", "popup.css", "popup.html", "popup.js",
)


def read_manifest(path: Path) -> dict:
    # json.loads rejects trailing non-whitespace characters. This catches
    # the previous literal "\\n" suffix that Chrome reported as trailing characters.
    raw = path.read_text(encoding="utf-8")
    data = json.loads(raw)
    if not isinstance(data, dict):
        raise ValueError(f"Manifest must be a JSON object: {path}")
    if data.get("manifest_version") != 3:
        raise ValueError(f"Manifest must use Manifest V3: {path}")
    if data.get("version") != VERSION:
        raise ValueError(f"Manifest version must be {VERSION}: {path}")
    return data


def main() -> None:
    for part in SOURCE_PARTS:
        if not part.is_file():
            raise FileNotFoundError(f"Missing source chunk: {part.relative_to(ROOT)}")

    content_js = "\n".join(part.read_text(encoding="utf-8").rstrip() for part in SOURCE_PARTS) + "\n"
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

        manifest = read_manifest(locale / "manifest.json")
        # Write a real newline, never a literal backslash+n sequence.
        manifest_text = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
        manifest_path = output / "manifest.json"
        manifest_path.write_text(manifest_text, encoding="utf-8")
        read_manifest(manifest_path)

        shared_files = {
            "background.js": ROOT / "src" / "background.js",
            "filter.css": ROOT / "src" / "filter.css",
            "popup.css": ROOT / "src" / "popup.css",
        }
        for filename, source in shared_files.items():
            if not source.is_file():
                raise FileNotFoundError(f"Missing shared source: {source}")
            shutil.copyfile(source, output / filename)
        (output / "content.js").write_text(content_js, encoding="utf-8")

        for filename in ("popup.html", "popup.js"):
            source = locale / filename
            if not source.is_file():
                raise FileNotFoundError(f"Missing localized UI: {source.relative_to(ROOT)}")
            shutil.copyfile(source, output / filename)

        for filename in ("background.js", "content.js", "popup.js"):
            subprocess.run(["node", "--check", str(output / filename)], check=True)

        missing = [name for name in REQUIRED_FILES if not (output / name).is_file()]
        if missing:
            raise RuntimeError(f"{language} package missing files: {', '.join(missing)}")

        zip_path = dist / f"asmrone-filter-v{VERSION}-{language}.zip"
        # Put extension files at ZIP root so extracting the archive gives a folder
        # that can be selected directly in chrome://extensions / edge://extensions.
        with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as archive:
            for file in sorted(output.iterdir()):
                archive.write(file, arcname=file.name)

        with zipfile.ZipFile(zip_path) as archive:
            bad = archive.testzip()
            if bad:
                raise RuntimeError(f"ZIP CRC validation failed for {zip_path.name}: {bad}")
            names = set(archive.namelist())
            if not set(REQUIRED_FILES).issubset(names):
                raise RuntimeError(f"{zip_path.name} is missing required extension files")
            # Crucial: parse the manifest from inside the actual ZIP.
            zipped_manifest = json.loads(archive.read("manifest.json").decode("utf-8"))
            if zipped_manifest.get("manifest_version") != 3 or zipped_manifest.get("version") != VERSION:
                raise RuntimeError(f"Invalid zipped manifest for {language}")

        print(f"Built and validated {zip_path.relative_to(ROOT)} ({zip_path.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
