const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");

global.chrome = {i18n:{getUILanguage:()=>"zh-HK"}};
require(path.join(root,"src/i18n.js"));
require(path.join(root,"src/page-routes.js"));
require(path.join(root,"src/playlist-config.js"));
require(path.join(root,"src/progress-filters.js"));

const I18N = globalThis.ASMRFilterI18n;
const Routes = globalThis.ASMRFilterRoutes;
const Playlists = globalThis.ASMRFilterPlaylists;

test("Traditional and Simplified Chinese language mappings remain intact", () => {
  for (const locale of ["zh-TW","zh_HK","zh-MO","zh-Hant","zh-Hant-TW"]) assert.equal(I18N.normalizeLanguage(locale),"zh-TW");
  for (const locale of ["zh-CN","zh-SG","zh-Hans","zh-Hans-CN"]) assert.equal(I18N.normalizeLanguage(locale),"zh-CN");
  assert.equal(I18N.resolveLanguage("auto"),"zh-TW");
});

test("five-language core labels remain available", () => {
  assert.equal(I18N.t("hideSameRj","zh-CN"),"一键显示/隐藏");
  assert.equal(I18N.t("hideSameRj","zh-TW"),"一鍵顯示／隱藏");
  assert.equal(I18N.t("hideSameRj","en"),"One-click show/hide");
  assert.equal(I18N.t("hideSameRj","ja"),"ワンクリック表示／非表示");
  assert.equal(I18N.t("hideSameRj","ko"),"한 번에 표시/숨기기");
  assert.equal(I18N.t("shortcutSettings","zh-CN"),"设置快捷键");
});

test("only normal Works listings are filterable", () => {
  assert.equal(Routes.isFilterableWorksPage(new URL("https://asmr.one/works?sort=created_at")),true);
  for (const href of ["https://asmr.one/work/RJ01422593","https://asmr.one/favourites","https://asmr.one/works?filter=marked","https://asmr.one/search"]) {
    assert.equal(Routes.isFilterableWorksPage(new URL(href)),false,href);
  }
});

test("custom playlist normalization and add/remove behavior remain intact", () => {
  const a="12345678-1234-1234-1234-123456789012", b="abcdef12-1234-1234-1234-123456789012";
  assert.equal(Playlists.normalizePlaylistId(`https://asmr.one/playlist/${a}`),a);
  const first=Playlists.addPlaylist([],a);
  const second=Playlists.addPlaylist(first.playlists,b);
  assert.deepEqual(second.playlists.map(x=>x.id),[a,b]);
  assert.deepEqual(Playlists.removePlaylist(second.playlists,a),[{id:b,name:""}]);
});

test("all five original progress filters remain in the same order", () => {
  assert.deepEqual(globalThis.ASMRFilterProgressFilters,["marked","listening","listened","replay","postponed"]);
  const content=fs.readFileSync(path.join(root,"src/content.js"),"utf8");
  assert.match(content,/hideMarked:true/);
  assert.match(content,/\["marked",\s*settings\.hideMarked\]/);
});
