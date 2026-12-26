# Build source layout

The canonical extension source is assembled by the root build.py.

- src/content.js.part1, part2, part3: ordered chunks of the shared v2.4.0-based content script.
- src/i18n.js: four-language runtime dictionary shared by the popup and page controls.
- src/background.js: Manifest V3 service worker for ASMR.one API reads and explicit playlist export.
- src/filter.css: hides the v2.4 card marker and retains compatibility with the v2.3 marker.
- src/popup.css: shared popup styling.
- popup.html and popup.js: one universal popup with browser-language detection and manual language selection.
- _locales/en, zh_CN, ja, ko: Chrome-localized extension name and description.
- icons/: toolbar and Chrome Web Store icon assets.

Run python build.py. It validates the manifest, localization files, JavaScript syntax, hidden marker/CSS consistency, required files, and the universal ZIP.
