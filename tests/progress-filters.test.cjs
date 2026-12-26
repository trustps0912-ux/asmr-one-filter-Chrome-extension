const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

require("../src/progress-filters.js");

test("Want to listen uses ASMR.one's marked review filter", () => {
  assert.equal(globalThis.ASMRFilterProgressFilters[0], "marked");
  assert.deepEqual(globalThis.ASMRFilterProgressFilters, [
    "marked", "listening", "listened", "replay", "postponed"
  ]);
});

test("Want to listen is enabled by default and wired to the marked status", () => {
  const part1 = fs.readFileSync(path.join(__dirname,"../src/content.js.part1"),"utf8");
  const part2 = fs.readFileSync(path.join(__dirname,"../src/content.js.part2"),"utf8");
  const popup = fs.readFileSync(path.join(__dirname,"../popup.js"),"utf8");
  assert.match(part1, /hideMarked:true/);
  assert.match(part2, /\["marked",\s*settings\.hideMarked\]/);
  assert.match(popup, /hideMarked:true/);
  assert.match(popup, /"hideMarked"/);
});
