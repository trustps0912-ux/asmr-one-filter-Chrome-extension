<p align="center"><img src="icons/icon128.png" width="112" height="112" alt="ASMR.one Work Filter icon"></p>

<h1 align="center">ASMR.one Work Filter v2.6.2</h1>

**Feedback and suggestions (use the code block copy button):**

```text
trustps0912@gmail.com
```

<p align="center"><strong>Official release · Chrome / Edge · Manifest V3</strong><br>MIT License</p>

<p align="center"><a href="https://trustps0912-ux.github.io/asmr-one-filter-Chrome-extension/">Website</a> · <a href="https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=en">Chrome Web Store</a> · <a href="https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip">Download source archive</a> · <a href="LICENSE">License</a></p>

[简体中文](README.md) · [繁體中文](README.zh-TW.md) · English · [日本語](README.ja.md) · [한국어](README.ko.md)

## Interface screenshot

<p align="center"><img src="docs/assets/screenshots/03_English.webp" width="900" alt="ASMR.one Work Filter English interface"></p>

## Features

- **Account-history filters**: independently hide Rated, Want to listen (Marked), Listening, Listened, Replay, and Postponed works.
- **Two filtering modes**: filter only when the page loads, or enable real-time filtering.
- **Real-time incremental updates**: load the complete account history and custom playlists once, then update only the affected work after successful rating or Marked playlist changes.
- **Force refresh on page reload**: reloading the general Works page performs a full list refresh; manual force refresh remains available.
- **Persistent multi-playlists**: add multiple playlists, remove them independently, and combine all saved lists for filtering.
- **Browser keyboard shortcuts**: configure force-refresh and one-click show/hide in the browser's extension-shortcuts settings.
- **Five built-in languages**: Traditional Chinese, Simplified Chinese, English, Japanese, and Korean, with automatic browser-language detection and manual selection.
- **Safe page scope**: automatic hiding runs only on the regular `/works` listing. Work details, Favorites, and personal progress pages are left untouched.
- **Status and export**: view loading/filter statistics and manually export account records to a selected playlist.

Source archive: [v2.6.2 complete source package (build scripts, tests, website, and localized documentation)](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.6.2/asmrone-filter-v2.6.2-source-public.zip).

## Install

1. Open the [Chrome Web Store listing](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=en), select **Add to Chrome**, and confirm the installation.
2. After installation, sign in to ASMR.one and refresh the Works page.

## Keyboard shortcuts

Suggested defaults are `Alt + Shift + R` (force refresh lists) and `Alt + Shift + H` (toggle same-source show/hide). Change either shortcut in your browser's extension-shortcuts page.

## Privacy

The extension reads account records through your existing ASMR.one browser session. It never requests or stores your password. Filter settings, cache, and custom playlist configuration are stored locally in the browser. Real-time mode processes ASMR.one rating and playlist-membership changes. Exporting account records to a playlist is always a user-initiated action.

## Official release

Install from the [Chrome Web Store](https://chromewebstore.google.com/detail/asmrone-work-filter/ngemjmcpkppidpibhcbblpackmolbkjm?hl=en). GitHub Releases remain available for source archives and optional manual-install packages.
