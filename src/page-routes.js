(() => {
  "use strict";
  function isLibraryManagementPage(locationLike) {
    const path = String(locationLike?.pathname || "").toLowerCase();
    const search = String(locationLike?.search || "");
    const href = String(locationLike?.href || "").toLowerCase();
    let filter = "";
    try { filter = new URLSearchParams(search).get("filter")?.toLowerCase() || ""; } catch (_) {}
    const managedSegments = /\/(?:favourites|favorites|playlists?|reviews?|history|my|user|profile|marked|rated|listening|listened|replay|postponed)(?:\/|$)/;
    return managedSegments.test(path) ||
      ["marked","rated","listening","listened","replay","postponed"].includes(filter) ||
      /(?:^|[?&#])marked(?:[=&#]|$)/i.test(href);
  }
  globalThis.ASMRFilterRoutes = Object.freeze({isLibraryManagementPage});
})();
