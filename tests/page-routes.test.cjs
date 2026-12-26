const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/page-routes.js");
const Routes = globalThis.ASMRFilterRoutes;

for (const href of [
  "https://asmr.one/works",
  "https://asmr.one/works/",
  "https://asmr.one/works?sort=created_at",
  "https://www.asmr.one/works?filter=marked"
]) {
  test(`only Works listings are filterable: ${href}`, () => {
    assert.equal(Routes.isFilterableWorksPage(new URL(href)), true);
  });
}

for (const href of [
  "https://asmr.one/work/RJ01422593",
  "https://asmr.one/favourites",
  "https://asmr.one/favorites",
  "https://asmr.one/playlists",
  "https://asmr.one/playlist/12345678-1234-1234-1234-123456789012",
  "https://asmr.one/reviews",
  "https://asmr.one/review?filter=listening",
  "https://asmr.one/history",
  "https://asmr.one/user/12345",
  "https://asmr.one/profile",
  "https://asmr.one/search",
  "https://asmr.one/"
]) {
  test(`non-Works page is never hidden: ${href}`, () => {
    assert.equal(Routes.isFilterableWorksPage(new URL(href)), false);
  });
}

test("library routes are still identified for compatibility", () => {
  assert.equal(Routes.isLibraryManagementPage(new URL("https://asmr.one/favourites")), true);
  assert.equal(Routes.isLibraryManagementPage(new URL("https://asmr.one/works?filter=marked")), true);
});
