const { test } = require("node:test");
const assert = require("node:assert");
const { estCeLaPause } = require("./pause.js");

test("mercredi 10h -> NON", () => {
  assert.ok(estCeLaPause(new Date(2025, 0, 1, 10, 0)).startsWith("NON"));
});

test("mercredi 13h -> OUI (déjeuner)", () => {
  assert.ok(estCeLaPause(new Date(2025, 0, 1, 13, 0)).startsWith("OUI"));
});

test("samedi 3h du mat -> OUI", () => {
  assert.ok(estCeLaPause(new Date(2025, 0, 4, 3, 0)).startsWith("OUI"));
});

test("pause café 16h32 -> OUI", () => {
  assert.ok(estCeLaPause(new Date(2025, 0, 1, 16, 32)).startsWith("OUI"));
});

test("mercredi 14h -> NON", () => {
  assert.ok(estCeLaPause(new Date(2025, 0, 1, 14, 0)).startsWith("NON"));
});
