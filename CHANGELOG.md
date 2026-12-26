# Changelog

## v2.4.2 — 2026-12-27
- Restored the complete v2.4.0 filtering implementation, cache keys, settings migration, message protocol, and RJ card-visibility behavior.
- Added one display-only exception: Favorites, Marked, and playlist management URLs restore hidden cards and pause filtering.
- RJ/VJ/BJ source matching affects only the card's hidden display attribute; it does not alter account records or server data.
- v2.4.1 has been withdrawn and its release/tag deleted.

## v2.4.1 — withdrawn
- Unusable release withdrawn; do not install. Use v2.4.2.


## v2.3.3 — 2026-12-27
- Read account review states and a configured blacklist playlist concurrently, with a shared four-request API limit.
- Fetch playlist and review pages in parallel batches instead of waiting for each page sequentially.
- Fetch optional playlist metadata alongside the first works page.
- Added a prominent live progress banner at the top of ASMR.one, including playlist item/page counts when available.
- The page banner is fixed-position (does not shift page layout) and is removed from the DOM after the final filtering scan.
- Cached repeated DOM work-item counts during each scan and highlighted loading status in the extension popup.
- Existing filter behavior, Marked fallback, and manual playlist export remain unchanged.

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
