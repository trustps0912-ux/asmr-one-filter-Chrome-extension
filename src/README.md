# Source layout

Complete source for ASMR.one Work Filter v2.6.2.

- `src/content.js`: page filtering, cache management, refresh flow, and loading UI.
- `src/realtime-review.js`: normalization and incremental application of rating, progress, and playlist membership changes.
- `src/page-bridge.js`: detects successful rating/progress writes and playlist add/remove operations in the page context.
- `src/background.js`: Manifest V3 service worker for API operations, playlist export, and native extension commands.
- `src/progress-filters.js`: account progress filters including Want to listen (Marked).
- `src/i18n.js`: five-language popup and page-status translations.
- `src/playlist-config.js`, `src/page-routes.js`: playlist normalization and safe page-route selection.
- `src/filter.css`, `src/popup.css`, root `popup.html` and `popup.js`: UI.
- `_locales/`: extension metadata and command labels for five languages.
- `docs/`: multilingual website, real popup preview, and privacy pages.

## Build

Run `python build.py`. The build validates the Manifest V3 version, supported hosts, command definitions, locale resources, JavaScript syntax, filter markers, required package files, regression tests, and ZIP integrity.
