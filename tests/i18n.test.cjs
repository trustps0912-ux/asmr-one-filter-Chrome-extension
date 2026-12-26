const test = require("node:test");
const assert = require("node:assert/strict");

global.chrome = {i18n:{getUILanguage:()=>"zh-HK"}};
require("../src/i18n.js");
const I18N = globalThis.ASMRFilterI18n;

test("Traditional Chinese browser regions resolve to Traditional Chinese", () => {
  for (const locale of ["zh-TW","zh_HK","zh-MO","zh-Hant","zh-Hant-TW","zh-HK-x-private"]) {
    assert.equal(I18N.normalizeLanguage(locale), "zh-TW", locale);
  }
});

test("Simplified Chinese regions remain Simplified Chinese", () => {
  for (const locale of ["zh-CN","zh-SG","zh-Hans","zh-Hans-CN"]) {
    assert.equal(I18N.normalizeLanguage(locale), "zh-CN", locale);
  }
});

test("English, Japanese, and Korean keep their language mappings", () => {
  assert.equal(I18N.normalizeLanguage("en-US"), "en");
  assert.equal(I18N.normalizeLanguage("ja-JP"), "ja");
  assert.equal(I18N.normalizeLanguage("ko-KR"), "ko");
});

test("automatic language detection recognizes a Hong Kong browser locale", () => {
  assert.equal(I18N.resolveLanguage("auto"), "zh-TW");
});

test("the Traditional Chinese dictionary includes key playlist and filter labels", () => {
  assert.equal(I18N.t("playlistTitle","zh-TW"), "自訂播放清單");
  assert.equal(I18N.t("playlistAdd","zh-TW"), "＋ 新增");
  assert.match(I18N.t("statusOtherPage","zh-TW"), /Works/);
  assert.equal(I18N.t("languageZhTraditional","zh-TW"), "繁體中文");
});

test("show/hide label is concise and Want to listen is localized in all five languages", () => {
  assert.equal(I18N.t("hideSameRj","zh-CN"), "一键显示/隐藏");
  assert.equal(I18N.t("hideSameRj","zh-TW"), "一鍵顯示／隱藏");
  assert.equal(I18N.t("hideSameRj","en"), "One-click show/hide");
  assert.equal(I18N.t("hideSameRj","ja"), "ワンクリック表示／非表示");
  assert.equal(I18N.t("hideSameRj","ko"), "한 번에 표시/숨기기");
  assert.match(I18N.t("hideMarked","zh-CN"), /想听/);
  assert.match(I18N.t("hideMarked","zh-TW"), /想聽/);
  assert.match(I18N.t("hideMarked","en"), /Want to listen/);
});
