const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/manual-rules.js");
const Rules = globalThis.ASMRFilterRules;

test("personal blocks add exact work IDs", () => {
  const result = Rules.effectiveBlockedIds(new Set(["10"]), new Set(["20"]), new Set(), true);
  assert.deepEqual([...result].sort(), ["10","20"]);
});

test("personal allow rules override automatic and manual blocks", () => {
  const result = Rules.effectiveBlockedIds(new Set(["10","11"]), new Set(["12"]), new Set(["10","12"]), true);
  assert.deepEqual([...result].sort(), ["11"]);
});

test("disabling personal overrides restores automatic filters", () => {
  const result = Rules.effectiveBlockedIds(new Set(["10"]), new Set(["20"]), new Set(["10"]), false);
  assert.deepEqual([...result], ["10"]);
});

test("one click allows an automatically blocked work, then restores automatic filtering", () => {
  const first = Rules.toggle({id:"100", automaticBlocked:true, manualBlockedIds:new Set(), manualAllowedIds:new Set()});
  assert.equal(first.manualAllowedIds.has("100"), true);
  const second = Rules.toggle({id:"100", automaticBlocked:true, ...first});
  assert.equal(second.manualAllowedIds.has("100"), false);
});

test("one click blocks an otherwise visible work, then removes its manual block", () => {
  const first = Rules.toggle({id:"200", automaticBlocked:false, manualBlockedIds:new Set(), manualAllowedIds:new Set()});
  assert.equal(first.manualBlockedIds.has("200"), true);
  const second = Rules.toggle({id:"200", automaticBlocked:false, ...first});
  assert.equal(second.manualBlockedIds.has("200"), false);
});

test("manual allow state wins over automatic and manual block state", () => {
  assert.equal(Rules.cardState({
    id:"300", automaticBlocked:true,
    manualBlockedIds:new Set(["300"]), manualAllowedIds:new Set(["300"]), enabled:true
  }), "allowed");
});

test("turning off personal overrides does not erase saved rules", () => {
  const blocks = new Set(["400"]);
  const allows = new Set(["401"]);
  assert.equal(Rules.cardState({id:"400", automaticBlocked:false, manualBlockedIds:blocks, manualAllowedIds:allows, enabled:false}), "disabled");
  assert.equal(blocks.has("400"), true);
  assert.equal(allows.has("401"), true);
});
