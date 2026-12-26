const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/page-routes.js");
const Routes = globalThis.ASMRFilterRoutes;
const managementUrls = [
  "https://asmr.one/favourites",
  "https://asmr.one/favorites",
  "https://asmr.one/playlists",
  "https://asmr.one/playlist/12345678-1234-1234-1234-123456789012",
  "https://asmr.one/reviews",
  "https://asmr.one/review?filter=listening",
  "https://asmr.one/history",
  "https://asmr.one/user/12345",
  "https://asmr.one/profile",
  "https://asmr.one/works?filter=marked",
  "https://asmr.one/works?filter=postponed"
];
for (const href of managementUrls) {
  test(`management view is fully visible: ${href}`, () => {
    assert.equal(Routes.isLibraryManagementPage(new URL(href)), true);
  });
}
test("normal Works page remains eligible for filtering", () => {
  assert.equal(Routes.isLibraryManagementPage(new URL("https://asmr.one/works")), false);
});
test("individual work detail page remains eligible for filtering", () => {
  assert.equal(Routes.isLibraryManagementPage(new URL("https://asmr.one/work/123456")), false);
});
