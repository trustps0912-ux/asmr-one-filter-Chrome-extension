# ASMR.one Work Filter v2.4.1

A lightweight Chrome / Edge Manifest V3 extension for filtering works on ASMR.one.

## What's new in v2.4.1

- Split **Rated, Listening, Listened, Replay, and Postponed** into five independent switches.
- Removed **all RJ/VJ/BJ cross-edition matching**. Filtering now uses only each work's exact numeric ID, so another work sharing an RJ number is not hidden as a side effect.
- Protected `/favourites`, `/playlists`, and `/playlist/{id}`: filtering pauses on these management pages and restores cards previously hidden by the extension.
- Marked is no longer fetched as an automatic progress state. Use a dedicated user-managed blacklist playlist with its own filter switch.
- Updated the popup to a dark violet theme with rounded controls and synchronized the homepage, preview, documentation, and release notes.

## Features

- Independent filters for Rated, Listening, Listened, Replay, and Postponed.
- Exact work-ID matching only. RJ/VJ/BJ source numbers are never used to infer or hide other editions.
- Favorites and playlist management routes are protected from hiding; the homepage includes a four-language FAQ and usage checklist.
- A dedicated blacklist playlist with an independent enable/disable switch. Manually add Marked works to it when needed.
- Concurrent account and playlist loading, batched pagination, and a shared limit of four simultaneous API requests.
- A prominent page-top progress indicator that is removed from the DOM after filtering, leaving no layout gap.
- Local settings and cache. The extension never requests or stores your ASMR.one password.

## Download

- [Simplified Chinese](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.1-zh-CN.zip)
- [English](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.1-en.zip)
- [日本語](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.1-ja.zip)
- [한국어](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest/download/asmrone-filter-v2.4.1-ko.zip)

## Install

1. Download and extract the package for your language.
2. Open `chrome://extensions/` or `edge://extensions/`.
3. Enable Developer mode and choose **Load unpacked**.
4. Select the extracted folder that directly contains `manifest.json`.
5. Sign in to ASMR.one and open the Works page.

## Marked workaround

Marked is not loaded automatically as a separate account status. Create a dedicated blacklist playlist on ASMR.one, manually add the Marked works you want to hide, enter its URL or ID in the popup, and enable **Hide works in the blacklist playlist**. The manual export action can export Rated, Marked, Listening, Listened, Replay, and Postponed records to the selected playlist. Use a dedicated empty playlist and verify the target before writing.

## Matching behavior

- Exact work-ID matching only uses IDs supplied by the selected account-record categories or the enabled playlist.
- RJ/VJ/BJ source codes are not used for matching.
- `/favourites`, `/playlists`, and `/playlist/{id}` are protected management routes where filtering is paused.
- Changing a filter switch immediately rescans the current page.

## Validation and limitations

The build checks JavaScript syntax, Manifest JSON, required files, and ZIP integrity. These static checks do not replace end-to-end testing with every live account or very large playlist. ASMR.one API or page-layout changes may require maintenance.

## Version history

- **v2.4.1** — Independent state filters, protected management pages, exact work-ID matching only, and a four-language homepage FAQ/checklist.
- **v2.3.3** — Faster concurrent account/playlist loading and a live page-top progress indicator.
- **v2.3.2** — Temporarily removed same-source edition matching in favor of exact work IDs.
- **v2.3.1** — Fixed Manifest packaging and moved extension files to the ZIP root.

MIT License. See [LICENSE](LICENSE).

**AI assistance disclosure:** Code organization, documentation, and some translations were prepared with AI assistance and reviewed by the project maintainer.
