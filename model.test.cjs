const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("2026-03-04 · 5/5\nEarly delivery.").mean, 5));
test("reject impossible dates", () =>
  assert.deepEqual(calculate("2026-02-29 · 4/5\nSample").invalid, [1]));
test("no ratings means no average", () => assert.equal(calculate("").mean, null));
test("filter ratings", () =>
  assert.equal(calculate("2026-04-03 · 2/5\nLate delivery.", "Delivery", true).mean, 2));
test("each row contributes equally", () =>
  assert.equal(
    calculate("2026-03-01 · 1/5\nSample\n\n2026-03-02 · 1/5\nSample\n\n2026-04-01 · 4/5\nSample")
      .mean,
    2,
  ));
