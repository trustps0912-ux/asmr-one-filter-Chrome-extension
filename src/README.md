# Build source layout

The canonical extension source is assembled by `build.py`.

- `background.js`: Manifest V3 service worker for cross-origin API calls and user-triggered playlist export.
- `content.js.part1`, `content.js.part2`, `content.js.part3`: ordered chunks of the page filtering/content script. The build script concatenates them into `content.js`.
- `filter.css`: hides the full layout cell so the Quasar grid can reflow.
- `popup.css`: shared layout styles.
- `../locales/{zh-CN,en,ja,ko}/`: translated manifest and popup UI files.

Run `python build.py` locally. The script checks JavaScript syntax using Node.js, validates each Manifest, and creates four ZIP packages under `dist/`. GitHub Actions runs the same build and publishes the ZIPs as a GitHub Release.
