# Changelog

## v2.3.2 — 2026-12-27
- Removed the nonfunctional cross-edition source-code matching option and its filtering logic.
- Filtering now matches only work IDs present in the account history or configured playlist.
- Invalidated the previous cache format so legacy source-code matches cannot keep hiding other editions.
- Kept account rating/progress filters, the Marked playlist fallback, and manual playlist export.
- Updated the localized extension popups, manifests, homepage, and documentation.

## v2.3.1 — 2026-12-26
- Fixed generated Manifest files ending with literal backslash-n characters.
- Added JSON parsing checks for source manifests and manifests read back from each ZIP.
- Changed ZIP layout so extension files are at the archive root; after extraction, the selected folder directly contains manifest.json.
- Added required-file and ZIP CRC checks.
- Updated four-language installation instructions.

## v2.3.0
- Added dedicated blacklist playlist input and reading.
- Added user-triggered export of rated/progress records to a playlist.
- Added Chinese, English, Japanese, and Korean UI packages.
- Documented permissions, privacy, installation, and known validation limitations.

## AI assistance
Code organization, documentation, and some translations were prepared with AI assistance. The project maintainer reviewed, integrated, and published the work.
