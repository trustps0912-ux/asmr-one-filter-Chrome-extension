(() => {
  "use strict";
  function isFilterableWorksPage(locationLike) {
    const path = String(locationLike?.pathname || "").toLowerCase().replace(/\/+$/, "") || "/";
    return path === "/works";
  }
  function isLibraryManagementPage(locationLike) {
    const path = String(locationLike?.pathname || "").toLowerCase().replace(/\/+$/, "");
    const search = String(locationLike?.search || "");
    let filter = "";
    try { filter = new URLSearchParams(search).get("filter")?.toLowerCase() || ""; } catch (_) {}
    const roots = ["/favourites","/favorites","/playlists","/playlist","/reviews","/review","/history","/my","/user","/profile","/marked","/rated","/listening","/listened","/replay","/postponed"];
    return roots.some(root => path === root || path.startsWith(root + "/")) ||
      ["marked","rated","listening","listened","replay","postponed"].includes(filter);
  }
  globalThis.ASMRFilterRoutes = Object.freeze({isFilterableWorksPage,isLibraryManagementPage});
})();
