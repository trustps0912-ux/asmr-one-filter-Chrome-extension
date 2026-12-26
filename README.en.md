# ASMR.one Work Filter v2.4.2

A Chrome / Edge Manifest V3 extension for filtering works on ASMR.one.

## v2.4.2 patch
- Restores the complete v2.4.0 filtering pipeline and adds only a display-layer bypass for Favorites, Marked, and playlist management URLs. Hidden cards are restored and filtering is skipped on those pages.
- Preserves the original optional RJ/VJ/BJ setting exactly as a card-visibility rule. It does not modify account records, cache data, or server work data; the option remains off by default.
- v2.4.1 has been withdrawn. Do not install it; use v2.4.2 instead.

## v2.3.3 performance and progress feedback\n- Reads account history and a configured blacklist playlist concurrently. Review and playlist pages are fetched in parallel batches, with a shared four-request API limit.\n- Shows a live progress banner at the top of ASMR.one while loading, including playlist counts when available. The fixed-position banner is removed after the final filtering scan and never reserves page space.\n- Caches repeated DOM work-item counts during a scan.\n\n## v2.3.2 changes
- Removed the nonfunctional same-source edition matching option and its filtering logic. Filtering now matches only work IDs in your account records.
- Kept account-history filtering, the Marked playlist fallback, and user-triggered playlist export.

## v2.3.1 packaging fix
This release fixes the v2.3.0 packaging bug: generated `manifest.json` files ended with literal backslash-n characters, so Chrome/Edge rejected the extension. The build now validates the Manifest as JSON before packaging and parses the Manifest again from every generated ZIP. ZIP files now contain files at the archive root; after extraction, select that extracted folder in **Load unpacked**.

## Features
- Hide works with account rating or progress records: Rated, Marked, Listening, Listened, Replay, and Postponed.
- Cache-first filtering reduces repeated account-history loading.
- Supports a dedicated blacklist playlist as a fallback when Marked records are incomplete.
- Exporting account history to a playlist is user initiated; it never runs automatically on page load.
- Hides the relevant Quasar grid cell so remaining cards can reflow.

## Install
1. Download [the English v2.4.2 package](https://github.com/trustps0912-ux/asmr-one-filter-Chrome-extension/releases/download/v2.3.3/asmrone-filter-v2.4.2-en.zip).
2. Extract the ZIP. The extracted folder should directly contain `manifest.json`, `content.js`, and `popup.html`.
3. Open chrome://extensions/ or edge://extensions/.
4. Enable Developer mode, choose **Load unpacked**, and select the extracted folder that directly contains `manifest.json`.
5. Sign in to ASMR.one and open the Works page.

## Marked workaround
Create a dedicated playlist such as Filter Blacklist, enter its URL or ID in the extension, and click **Save and read playlist**. To populate it from your account history, manually use **Export ratings / all progress to playlist**. This writes to the selected playlist, so use a dedicated empty playlist and verify the target first.

## Permissions and privacy
- `storage` saves settings and the local filtering cache.
- ASMR.one API host permissions allow access to account records and playlist contents.
- The extension does not request or store your password; it reuses the site's existing signed-in session locally.
- Playlist export only runs after an explicit user action.
- Public or link-only playlists may be visible to others. Use a private playlist if privacy matters.

## Validation and limitations
The build validates JavaScript syntax, Manifest JSON, required files, and ZIP integrity. This does not replace end-to-end testing with every live account. ASMR.one API or page-layout changes may require maintenance.

## License
MIT License. See LICENSE.

**AI assistance disclosure:** Code organization, documentation, and some translations were prepared with AI assistance; the project maintainer reviewed, integrated, and published the work.
