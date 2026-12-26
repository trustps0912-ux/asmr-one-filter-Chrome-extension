(() => {
  "use strict";

  function isFilterableWorksPage(locationLike) {
    const path = String(locationLike?.pathname || "").toLowerCase().replace(/\\/+$/, "") || "/";
    return path === "/works";
  }

  function isLibraryManagementPage(locationLike) {
    const path = String(locationLike?.pathname || "").toLowerCase();
    const search = String(locationLike?.search || "");
    let filter = "";
    try { filter = new URLSearchParams(search).get("filter")?.toLowerCase() || ""; } catch (_) {}
    return /\\/(?:favourites|favorites|playlists?|reviews?|history|my|user|profile|marked|rated|listening|listened|replay|postponed)(?:\\/|$)/.test(path) ||
      ["marked","rated","listening","listened","replay","postponed"].includes(filter);
  }

  globalThis.ASMRFilterRoutes = Object.freeze({isFilterableWorksPage, isLibraryManagementPage});
})();
