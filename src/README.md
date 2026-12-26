# Source layout

This repository contains the complete source for the official ASMR.one Work Filter v2.5.3 extension.

- `src/content.js.part1`, `part2`, and `part3`: ordered parts assembled into the page content script.
- `src/progress-filters.js`: the supported account progress filters, including Want to listen (Marked).
- `src/i18n.js`: runtime translations for the popup and page status.
- `src/background.js`: Manifest V3 service worker for API operations and explicit playlist export.
- `src/page-bridge.js`: detects successful review/progress writes in the page context.
- `src/page-routes.js`: identifies supported page routes.
- `src/filter.css`: styles hidden work cards.
- `src/popup.css`, root `popup.html`, and `popup.js`: the extension popup.
- `_locales/`: Chrome / Edge extension name and description in five languages.
- `icons/`: extension toolbar and store icons.

## Build

Run `python build.py`. The build validates the manifest, all five locale files, JavaScript syntax, PNG assets, filtering markers, required files, tests, and ZIP integrity.
