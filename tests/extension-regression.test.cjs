const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");

const manifest = JSON.parse(fs.readFileSync(path.join(root,"manifest.json"),"utf8"));
const content = fs.readFileSync(path.join(root,"src/content.js"),"utf8");
const pageBridge = fs.readFileSync(path.join(root,"src/page-bridge.js"),"utf8");
const popupHtml = fs.readFileSync(path.join(root,"popup.html"),"utf8");
const popupJs = fs.readFileSync(path.join(root,"popup.js"),"utf8");
const i18nSource = fs.readFileSync(path.join(root,"src/i18n.js"),"utf8");

test("reload on the general Works route forces a full list refresh", () => {
  assert.match(content, /if\s*\(isFilterableWorksPage\(\)\)\s*\{[\s\S]{0,260}refreshNow\(true,\s*false\)/);
});

test("loading panel retains the full progress UI without the obsolete footer message", () => {
  assert.doesNotMatch(content, /loadingFoot|className\s*=\s*["']foot["']|panel\.append\(heading,\s*detail,\s*track,\s*foot\)/);
  assert.match(content, /panel\.append\(heading,\s*detail,\s*track\)/);
});

test("manifest declares only the two requested native commands", () => {
  assert.deepEqual(Object.keys(manifest.commands).sort(), ["force-refresh-filter-list","toggle-same-rj"].sort());
  assert.equal(manifest.commands["force-refresh-filter-list"].suggested_key.default,"Alt+Shift+R");
  assert.equal(manifest.commands["toggle-same-rj"].suggested_key.default,"Alt+Shift+H");
  for (const locale of ["en","zh_CN","zh_TW","ja","ko"]) {
    const messages = JSON.parse(fs.readFileSync(path.join(root,"_locales",locale,"messages.json"),"utf8"));
    assert.ok(messages.commandForceRefresh.message);
    assert.ok(messages.commandToggleSameRj.message);
  }
});

test("popup exposes shortcut links in the two requested rows", () => {
  assert.match(popupHtml, /id="shortcutToggleRj"/);
  assert.match(popupHtml, /id="shortcutRefresh"/);
  assert.match(popupJs, /chrome:\/\/extensions\/shortcuts/);
  assert.match(popupJs, /edge:\/\/extensions\/shortcuts/);
});

test("page bridge monitors add/remove membership endpoints", () => {
  assert.match(pageBridge, /add-works-to-playlist/);
  assert.match(pageBridge, /remove-works-from-playlist/);
  assert.match(content, /event\.data\?\.type === "playlist-mutated"/);
});

test("language dictionaries include shortcut labels in five languages", () => {
  global.chrome = {i18n:{getUILanguage:()=>"zh-CN"}};
  eval(i18nSource);
  const i18n = globalThis.ASMRFilterI18n;
  for (const lang of ["zh-CN","zh-TW","en","ja","ko"]) {
    assert.notEqual(i18n.t("shortcutSettings",lang),"shortcutSettings");
  }
  assert.equal(i18n.t("shortcutSettings","zh-CN"),"设置快捷键");
});


test("popup brand icon and title link to the official website", () => {
  assert.match(popupHtml, /class="brand" href="https:\/\/trustps0912-ux\.github\.io\/asmr-one-filter-Chrome-extension\/"/);
});
