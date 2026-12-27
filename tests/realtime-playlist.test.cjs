const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/realtime-review.js");
const API = globalThis.ASMRFilterRealtimeReview;
const A = "12345678-1234-1234-1234-123456789012";
const B = "abcdef12-1234-1234-1234-123456789012";

function bucket(ids = []) {
  return {ids:[...ids], rjs:[], workMap:{}, rjOrphans:[], count:ids.length};
}
function cache() {
  const filters = {rated:bucket(), marked:bucket(), listening:bucket(), listened:bucket(), replay:bucket(), postponed:bucket(), playlist:bucket()};
  const playlistBuckets = {[A]:bucket(["10"]),[B]:bucket(["10","20"])};
  filters.playlist = API.mergePlaylistBuckets(playlistBuckets);
  return {version:12, filters, playlistBuckets, counts:{accountWorks:0,rated:0,marked:0,listening:0,listened:0,replay:0,postponed:0,playlistWorks:2}, total:2, playlistWorks:2};
}

test("normalizes playlist add event using the ASMR.one body shape", () => {
  const event = API.normalizePlaylistMutation({path:"/api/playlist/add-works-to-playlist",requestBody:{id:A,works:[123,"456"]}});
  assert.deepEqual(event, {playlistId:A,action:"add",works:[{workId:"123",rj:null},{workId:"456",rj:null}]});
});

test("normalizes playlist removal event and nested work entries", () => {
  const event = API.normalizePlaylistMutation({path:"/api/playlist/remove-works-from-playlist",body:{playlistId:B,works:[{id:20,rj:"RJ01400566"}]}});
  assert.equal(event.action,"remove");
  assert.equal(event.playlistId,B);
  assert.deepEqual(event.works,[{workId:"20",rj:"RJ01400566"}]);
});

test("adds a marked work to both Marked and the configured system playlist", () => {
  const next = API.applyPlaylistMutationToCache(cache(),{playlistId:A,action:"add",works:[{workId:"30",rj:"RJ01400566"}]},true);
  assert.ok(next.filters.marked.ids.includes("30"));
  assert.ok(next.filters.playlist.ids.includes("30"));
  assert.equal(next.filters.playlist.workMap["30"],"RJ01400566");
  assert.equal(next.counts.marked,1);
  assert.equal(next.counts.playlistWorks,3);
});

test("removing a work from one custom list preserves it when another configured list still contains it", () => {
  const next = API.applyPlaylistMutationToCache(cache(),{playlistId:A,action:"remove",works:[{workId:"10"}]},false);
  assert.ok(next.filters.playlist.ids.includes("10"));
  assert.ok(next.filters.playlist.ids.includes("20"));
  assert.equal(next.filters.playlist.count,2);
});

test("removing a marked work clears the Marked rule without changing other playlist membership", () => {
  const before = cache();
  before.filters.marked = bucket(["55"]);
  const next = API.applyPlaylistMutationToCache(before,{playlistId:A,action:"remove",works:[{workId:"55"}]},true);
  assert.ok(!next.filters.marked.ids.includes("55"));
  assert.ok(next.filters.playlist.ids.includes("10"));
});

test("ignores playlist mutations outside a configured blacklist or the Marked target", () => {
  const next = API.applyPlaylistMutationToCache(cache(),{playlistId:"98765432-1234-1234-1234-123456789012",action:"add",works:[{workId:"9"}]},false);
  assert.equal(next,null);
});

test("default Marked playlist works even when it is not a configured blacklist playlist", () => {
  const markTarget = "99999999-1234-1234-1234-123456789012";
  const next = API.applyPlaylistMutationToCache(cache(), {
    playlistId:markTarget, action:"add", works:[{workId:"77",rj:"RJ01400566"}]
  }, true);
  assert.ok(next.filters.marked.ids.includes("77"));
  assert.ok(!next.filters.playlist.ids.includes("77"));
});

test("removing from the default Marked playlist removes only the Marked bucket", () => {
  const markTarget = "99999999-1234-1234-1234-123456789012";
  const before = cache();
  before.filters.marked = bucket(["77"]);
  const next = API.applyPlaylistMutationToCache(before, {
    playlistId:markTarget, action:"remove", works:[{workId:"77"}]
  }, true);
  assert.ok(!next.filters.marked.ids.includes("77"));
  assert.deepEqual(next.filters.playlist.ids, ["10","20"]);
});

test("review changes are accepted against the v12 cache schema", () => {
  const before = cache();
  const next = API.applyMutationsToCache(before, [{
    workId:"88", hasRating:false, hasProgress:true, progress:"marked", rj:"RJ01400566"
  }]);
  assert.ok(next);
  assert.ok(next.filters.marked.ids.includes("88"));
});
