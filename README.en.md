# ASMR.one Work Filter v2.3.0

A Chrome / Edge Manifest V3 extension for filtering works on ASMR.one.

## Features
- Hide works with account rating or progress records: Rated, Marked, Listening, Listened, Replay, and Postponed.
- Hide other editions/translations sharing the same RJ/VJ/BJ source code.
- Cache-first filtering reduces repeated account-history loading.
- Supports a dedicated blacklist playlist as a fallback when Marked records are incomplete.
- Exporting account history to a playlist is user initiated; it never runs automatically on page load.
- Hides the relevant Quasar grid cell so remaining cards can reflow.

## Install
1. Download the English package from the [latest release](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/latest).
2. Extract the ZIP.
3. Open chrome://extensions/ or edge://extensions/.
4. Enable Developer mode, choose Load unpacked, and select the extracted folder.
5. Sign in to ASMR.one and open the Works page.

## Marked workaround
Create a dedicated playlist such as Filter Blacklist, enter its URL or ID in the extension, and click Save and read playlist. To populate it from your account history, manually use Export ratings / all progress to playlist. This writes to the selected playlist, so use a dedicated empty playlist and verify the target first.

## Permissions and privacy
- storage saves settings and the local filtering cache.
- ASMR.one API host permissions allow access to account records and playlist contents.
- The extension does not request or store your password; it reuses the site's existing signed-in session locally.
- Playlist export only runs after an explicit user action.
- Public or link-only playlists may be visible to others. Use a private playlist if privacy matters.

## Validation and limitations
Static syntax, Manifest, and ZIP integrity checks do not replace end-to-end testing with every live account. ASMR.one API or page-layout changes may require maintenance.

## License
MIT License. See LICENSE.

**AI assistance disclosure:** Code organization, documentation, and some translations were prepared with AI assistance; the project maintainer reviewed, integrated, and published the work.
