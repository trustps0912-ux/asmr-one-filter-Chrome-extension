# ASMR.one Work Filter v2.5.3

A Chrome / Edge Manifest V3 extension built on the v2.4.0 filtering pipeline.

## What's new

- **One universal package** with Traditional Chinese, Simplified Chinese, English, Japanese, and Korean built in.
- **Automatic and manual language selection**. The popup detects the browser UI language by default; you can pin a language manually.
- **Persistent multi-playlist manager**. Add several custom playlists with the ＋ control, remove them individually, and keep the list across browser and extension restarts.
- **Combined playlist filtering**. All saved playlists are merged as one filtering source instead of overwriting the previous playlist.
- **Safe route scope**. Automatic hiding runs only on `/works`; work detail, Favorites, personal progress, and playlist pages are left untouched.
- **Faster updates**. Successful review/progress writes trigger an immediate refresh, with a one-minute cache interval as a fallback.
- Added an independent **Want to listen (Marked)** filter. It is enabled by default.
- Renamed the same-source edition control to **One-click show/hide**; the existing matching behavior is unchanged.
- Existing Listening, Listened, Replay, Postponed, export, cache, and loading behavior is retained.

## Install

1. Download the universal ZIP and extract it.
2. Open chrome://extensions/ or edge://extensions/.
3. Enable Developer mode and choose Load unpacked.
4. Select the extracted folder that directly contains manifest.json.
5. Sign in to ASMR.one and refresh the page.

## Custom playlist management

Enter an ASMR.one playlist URL or ID in the popup and click ＋ Add. Each saved playlist can be removed independently. All saved playlists are combined for filtering and stored in `chrome.storage.local`; the previous single-playlist setting is migrated automatically.

Automatic filtering runs only on `/works`. Work detail pages, Favorites, personal progress, and playlist-management pages are left unchanged to avoid hiding page containers.

## One-click publishing

See [Chrome Web Store publishing setup](docs/chrome-web-store-setup.md) for first-upload requirements and OAuth / GitHub Actions configuration.

- **GitHub Release**: after merging to main, run Build and publish the universal extension in GitHub Actions, or push a vX.Y.Z tag.
- **Chrome Web Store**: the first upload must be created manually in the Developer Dashboard. For subsequent uploads, configure the repository Actions secrets CWS_CLIENT_ID, CWS_CLIENT_SECRET, CWS_REFRESH_TOKEN, CWS_PUBLISHER_ID, and CWS_EXTENSION_ID, then run the workflow with Chrome Web Store publishing enabled.
- An upload submitted for review is not automatically approved or live. Check the Web Store Dashboard for review status.

## Build and validation

Run python build.py. The build checks Manifest JSON, locale messages, JavaScript syntax, the v2.4 hidden-attribute / CSS match, required files, and ZIP CRC. Static validation is not a substitute for testing with a live ASMR.one account.

## Privacy

Account records use the existing signed-in ASMR.one session; the extension never requests or stores your password. Custom playlist configurations are stored in browser-local chrome.storage.local. Settings and language preferences use chrome.storage.sync. Playlist export remains an explicit, confirmed write operation.

MIT License. Code, documentation, and translations were prepared with AI assistance and reviewed by the project maintainer.
