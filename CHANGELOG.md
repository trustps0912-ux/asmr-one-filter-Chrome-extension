# Official release

## v2.6.2 — Current official release

### Filtering and performance
- Added mutually exclusive refresh-only and real-time filtering modes.
- Real-time mode loads complete account history and custom playlists once, then updates only the affected work after successful rating or Marked playlist membership changes.
- Added focused delta checks and a recent-record polling fallback while retaining the last complete rule set.
- Reloading the general Works page now forces a complete list refresh.
- Manual force-refresh remains available.

### Interface and shortcuts
- Added browser-native commands for force-refreshing filter lists and toggling same-source RJ/VJ/BJ works.
- Added shortcut-settings links beside both controls.
- Removed obsolete loading footer text while retaining the loading title, details, and progress bar.
- Linked the popup brand icon and title to the official website.
- Unified popup outer section corner radius and ensured a consistent bottom scroll margin.

### Website and documentation
- Replaced the homepage text-only preview with an actual screenshot of the extension popup.
- Added an explicit automatic-language preference based on browser language preferences.
- Updated documentation, privacy pages, and all five built-in locales.

### v2.6.2 maintenance refresh (no version change)
- Rounded the actual popup surface by moving its background into a clipped shell; the HTML and body remain transparent.
- Consolidated popup scrolling into one bounded scroll container to prevent nested scroll behavior.
- Made the contact-copy confirmation visible in the popup and website footer.
- Fixed the initial language/playlists loading race and refreshes the two empty-playlist labels when the UI language changes.
- Kept the extension version at 2.6.2 and preserved all filtering behavior.
