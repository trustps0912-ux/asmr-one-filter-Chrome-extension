(() => {
  "use strict";

  function normalizePlaylistId(input) {
    const raw = String(input || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(raw);
      const match = url.pathname.match(/\\/playlist\\/([a-zA-Z0-9-]{12,})/i);
      if (match) return match[1];
      const queryId = url.searchParams.get("id");
      if (queryId && /^[a-zA-Z0-9-]{12,}$/.test(queryId)) return queryId;
    } catch (_) {}
    const direct = raw.match(/(?:^|\\/)playlist\\/([a-zA-Z0-9-]{12,})(?:[/?#]|$)/i);
    if (direct) return direct[1];
    return /^[a-zA-Z0-9-]{12,}$/.test(raw) ? raw : "";
  }

  function normalizePlaylists(value) {
    const result = [];
    const seen = new Set();
    for (const entry of Array.isArray(value) ? value : []) {
      const id = normalizePlaylistId(typeof entry === "string" ? entry : entry?.id);
      if (!id || seen.has(id)) continue;
      seen.add(id);
      result.push({
        id,
        name: String(typeof entry === "object" && entry ? entry.name || "" : "").trim().slice(0, 100)
      });
    }
    return result;
  }

  function addPlaylist(value, input) {
    const id = normalizePlaylistId(input);
    if (!id) return {ok:false, reason:"invalid", playlists:normalizePlaylists(value)};
    const playlists = normalizePlaylists(value);
    if (playlists.some(item => item.id === id)) return {ok:false, reason:"duplicate", playlists};
    playlists.push({id, name:""});
    return {ok:true, playlists};
  }

  function removePlaylist(value, id) {
    const normalized = normalizePlaylistId(id);
    return normalizePlaylists(value).filter(item => item.id !== normalized);
  }

  globalThis.ASMRFilterPlaylists = Object.freeze({
    normalizePlaylistId, normalizePlaylists, addPlaylist, removePlaylist
  });
})();
