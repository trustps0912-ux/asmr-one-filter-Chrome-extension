# Changelog

## v2.4.1 — 2026-12-27
- Protected `/favourites`, `/playlists`, and `/playlist/{id}` management pages: filtering pauses there and restores any cards previously hidden by the extension.
- Removed RJ/VJ/BJ source-code matching completely. Works are now filtered only by their exact numeric work IDs; another edition sharing an RJ number is not hidden unless its own ID matches.
- Added a new cache namespace and cache schema version so old v2.4.0 caches cannot reintroduce source-code matching.
- Added a four-language homepage FAQ and usage checklist, and updated all four localized popups to explain the protected management pages.
- Kept the five independent account-state switches, the user-managed blacklist playlist, manual export, and the existing account/API loading behavior.

## v2.4.0 — 2026-12-27
- Split Rated, Listening, Listened, Replay, and Postponed into independent user-controlled filters.
- Restored optional RJ/VJ/BJ same-source edition matching as a separate setting, disabled by default.
- Fixed false-positive hiding caused by treating an RJ source number as an ordinary numeric work ID.
- Kept exact work-ID matching and RJ/VJ/BJ source matching in separate sets.
- Removed Marked from automatic progress-state fetching. Marked works can be managed through a dedicated custom blacklist playlist with its own filter switch.
- Preserved user-triggered export of Rated, Marked, Listening, Listened, Replay, and Postponed records to a selected playlist.
- Migrated the former combined setting to the five individual state switches while leaving same-source matching disabled.
- Restyled the four localized popup settings with a dark violet theme and rounded controls.
- Updated the multilingual homepage preview, feature descriptions, READMEs, and release workflow.

## v2.3.3 — 2026-12-27
- Read account review states and a configured blacklist playlist concurrently, with a shared four-request API limit.
- Fetch playlist and review pages in parallel batches instead of waiting for each page sequentially.
- Fetch optional playlist metadata alongside the first works page.
- Added a prominent live progress banner at the top of ASMR.one, including playlist item/page counts when available.
- The page banner is fixed-position and removed from the DOM after the final filtering scan.
- Cached repeated DOM work-item counts during each scan and highlighted loading status in the popup.

## v2.3.2 — 2026-12-27
- Removed the then-unreliable cross-edition source-code matching option and its filtering logic.
- Filtering matched work IDs present in the account history or configured playlist.

## v2.3.1 — 2026-12-26
- Fixed generated Manifest files ending with literal backslash-n characters.
- Added JSON parsing checks for source manifests and manifests read back from every ZIP.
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
