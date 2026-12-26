(() => {
  "use strict";
  // ASMR.one uses filter=marked for the user's "Want to listen" list.
  globalThis.ASMRFilterProgressFilters = Object.freeze([
    "marked",
    "listening",
    "listened",
    "replay",
    "postponed"
  ]);
})();
