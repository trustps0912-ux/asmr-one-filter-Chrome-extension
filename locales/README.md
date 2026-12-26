# Localized UI sources

Each locale folder contains only translated presentation metadata and popup UI:
- `manifest.json`: localized extension name and description; technical permissions/content script configuration stays identical.
- `popup.html` and `popup.js`: translated popup labels, status messages, confirmation prompts, and explanations.

The content filtering implementation and background API logic are shared across all four languages. The localized builds are packaged by the root `build.py`.
