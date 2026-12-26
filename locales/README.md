# Localization

The official extension package contains five languages:

- Simplified Chinese: `zh-CN`
- Traditional Chinese: `zh-TW`
- English: `en`
- Japanese: `ja`
- Korean: `ko`

Edit `src/i18n.js` to update popup labels, status text, page progress, and feature descriptions. Edit `_locales/{locale}/messages.json` to update the extension name and description shown by Chrome and Edge.

The popup follows the browser UI language by default. Users can also choose a language manually; the preference is saved in `chrome.storage.sync`.

Run `python build.py` from the repository root to validate the translations and build the universal package.
