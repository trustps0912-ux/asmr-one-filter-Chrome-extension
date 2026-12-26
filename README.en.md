# ASMR.one Work Filter v2.5.0

A Chrome / Edge Manifest V3 extension built on the v2.4.0 filtering pipeline.

## What's new

- **One universal package** with Simplified Chinese, English, Japanese, and Korean built in.
- **Automatic and manual language selection**. The popup detects the browser UI language by default; you can pin a language manually.
- **One-click block / allow controls** on Favorites, personal progress, Marked, and playlist work cards.
- **Personal allow rules take priority** over automatic Rated, progress, playlist, and RJ/VJ/BJ filters. Restore automatic rules at any time.
- A popup master switch can temporarily disable personal overrides without deleting them.
- Management pages remain fully visible while the card-level controls are available.
- The original status filters, optional RJ/VJ/BJ card matching, custom blacklist playlist, manual export, cache, and loading behavior are retained.

## Install

1. Download the universal ZIP and extract it.
2. Open chrome://extensions/ or edge://extensions/.
3. Enable Developer mode and choose Load unpacked.
4. Select the extracted folder that directly contains manifest.json.
5. Sign in to ASMR.one and refresh the page.

## Personal block / allow rules

Rules are stored locally in the browser and isolated by the current signed-in account. A personal allow rule overrides automatic hiding. Turning off Enable personal overrides pauses both personal block and allow rules but keeps them saved. The clear button removes the current account's personal rules.

Favorites, personal progress, Marked, and playlist pages stay visible so each card can be managed. Normal Works pages continue to use the original automatic filters.

## One-click publishing

See [Chrome Web Store publishing setup](docs/chrome-web-store-setup.md) for first-upload requirements and OAuth / GitHub Actions configuration.

- **GitHub Release**: after merging to main, run Build and publish the universal extension in GitHub Actions, or push a vX.Y.Z tag.
- **Chrome Web Store**: the first upload must be created manually in the Developer Dashboard. For subsequent uploads, configure the repository Actions secrets CWS_CLIENT_ID, CWS_CLIENT_SECRET, CWS_REFRESH_TOKEN, CWS_PUBLISHER_ID, and CWS_EXTENSION_ID, then run the workflow with Chrome Web Store publishing enabled.
- An upload submitted for review is not automatically approved or live. Check the Web Store Dashboard for review status.

## Build and validation

Run python build.py. The build checks Manifest JSON, locale messages, JavaScript syntax, the v2.4 hidden-attribute / CSS match, required files, and ZIP CRC. Static validation is not a substitute for testing with a live ASMR.one account.

## Privacy

Account records use the existing signed-in ASMR.one session; the extension never requests or stores your password. Personal work rules are stored in browser-local chrome.storage.local. Settings and language preferences use chrome.storage.sync. Playlist export remains an explicit, confirmed write operation.

MIT License. Code, documentation, and translations were prepared with AI assistance and reviewed by the project maintainer.
