const test = require("node:test");
const assert = require("node:assert/strict");

require("../src/progress-filters.js");

test("Want to listen uses ASMR.one's marked review filter", () => {
  assert.equal(globalThis.ASMRFilterProgressFilters[0], "marked");
  assert.deepEqual(globalThis.ASMRFilterProgressFilters, [
    "marked", "listening", "listened", "replay", "postponed"
  ]);
});
