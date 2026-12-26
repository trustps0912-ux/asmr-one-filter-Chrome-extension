# Changelog

## v2.5.3

- Added an independent, default-enabled **Want to listen (Marked)** filter using ASMR.one's `filter=marked` review list.
- Shortened the same-source checkbox label to **One-click show/hide** across all five languages; the matching implementation is unchanged.
- Added the marked filter to account-work counts, cache validation, cached status counts, and the popup status summary.

## v2.5.2

- Renamed the same RJ/VJ/BJ edition checkbox to a hide/show quick toggle in Simplified Chinese, Traditional Chinese, English, Japanese, and Korean.
- Enabled this option by default for new/default settings.
- No matching algorithm, filtering logic, or other feature behavior was changed.


## v2.5.1 — visual asset refresh
- Updated the Chrome action icon declaration for 16, 32, 48, and 128 pixel variants so Chrome can select the appropriate toolbar resolution and refresh cached icon metadata.
- Bundled the canonical 32px and 128px extension icons inside the GitHub Pages `docs/assets/` directory. The website favicon, header brand, and hero product icon now reference assets that are actually deployed with the website.
- Updated the extension package version and visible version labels to 2.5.1. No filtering, playlist, or other runtime functionality was changed.

## v2.5.0 — release
- Adds Traditional Chinese (zh-TW), including browser-region detection for zh-TW, zh-HK, zh-MO, and zh-Hant.
- The universal package now includes five built-in languages: Traditional Chinese, Simplified Chinese, English, Japanese, and Korean.
- One universal package with built-in Chinese, English, Japanese, and Korean; automatic browser-language detection and manual language switching.
- Added persistent multi-playlist management with add/remove controls; saved playlists are combined instead of overwriting one another.
- Restricted automatic card hiding to the `/works` listing so work detail and management pages are left untouched.
- Added page-context detection of successful rating/progress writes to trigger immediate filtering updates, plus a one-minute cache refresh interval.
- Removed per-card one-click block/unblock controls and their popup settings as requested.
- Preserves the v2.4.0 filtering, cache, API, settings migration, and playlist-export pipeline; migrates the old single-playlist setting automatically.
- Fixes CSS selector consistency with the v2.4 hidden-card attribute.
- Adds universal ZIP build, GitHub Release workflow, and optional Chrome Web Store upload automation.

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
