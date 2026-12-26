const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/playlist-config.js");
const Playlists = globalThis.ASMRFilterPlaylists;
const idA = "12345678-1234-1234-1234-123456789012";
const idB = "abcdef12-1234-1234-1234-123456789012";

test("normalizes a playlist ID, URL, and URL query ID", () => {
  assert.equal(Playlists.normalizePlaylistId(idA), idA);
  assert.equal(Playlists.normalizePlaylistId("https://asmr.one/playlist/" + idA), idA);
  assert.equal(Playlists.normalizePlaylistId("https://asmr.one/?id=" + idA), idA);
});

test("keeps multiple playlists and deduplicates IDs", () => {
  const entries = Playlists.normalizePlaylists([idA,{id:idB,name:"My list"},idA]);
  assert.deepEqual(entries, [{id:idA,name:""},{id:idB,name:"My list"}]);
});

test("adds a new playlist without overwriting earlier entries", () => {
  const first = Playlists.addPlaylist([], idA);
  const second = Playlists.addPlaylist(first.playlists, "https://asmr.one/playlist/" + idB);
  assert.equal(second.ok, true);
  assert.deepEqual(second.playlists.map(item=>item.id), [idA,idB]);
});

test("rejects invalid and duplicate playlist IDs without losing saved entries", () => {
  const saved = [{id:idA,name:"Keep me"}];
  const invalid = Playlists.addPlaylist(saved, "not-a-playlist");
  const duplicate = Playlists.addPlaylist(saved, idA);
  assert.equal(invalid.reason, "invalid");
  assert.equal(duplicate.reason, "duplicate");
  assert.deepEqual(invalid.playlists, saved);
  assert.deepEqual(duplicate.playlists, saved);
});

test("removes only the selected playlist", () => {
  assert.deepEqual(Playlists.removePlaylist([{id:idA},{id:idB}],idA), [{id:idB,name:""}]);
});
