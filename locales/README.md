# Localization sources

The extension is shipped as one universal package.

- src/i18n.js is the single runtime translation dictionary for popup labels, status text, page progress, and one-click card controls. Add or edit translations here.
- _locales/en/messages.json, zh_CN/messages.json, ja/messages.json, and ko/messages.json localize the extension name and description shown by Chrome / Edge.
- The popup stores uiLanguage in chrome.storage.sync. The default value auto follows the browser UI language; a manually selected language is synchronized.

Run python build.py to produce one asmrone-filter-v2.5.0-universal.zip file.
