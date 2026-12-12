import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const window = {};
runInNewContext(readFileSync(new URL("./engine.js", import.meta.url), "utf8"), { window });
const { resolveLayout } = window.ClockHub;

test("an unconfigured archive keeps reader defaults", () => {
  assert.deepEqual({ ...resolveLayout({}, {}, null, "modal") }, {});
});

test("resolve per field and view, with variant overrides last", () => {
  const item = { appearance: { modal: { fit: "contain", zoom: 105 }, types: {
    survivor: { modal: { placement: "left", zoom: 120 } },
  } } };
  const card = { type: "survivor", presentation: {
    modal: { zoom: 150 }, card: { placement: "top" },
    variants: { teen: { modal: { placement: "top" } } },
  } };
  assert.deepEqual({ ...resolveLayout(item, card, "teen", "modal") }, { fit: "contain", zoom: 150, placement: "top" });
  assert.equal(resolveLayout(item, card, "adult", "modal").placement, "left");
  assert.equal(resolveLayout(item, card, "adult", "card").placement, "top");
  assert.equal(resolveLayout(item, card, "teen", "cast").placement, undefined);
  delete card.presentation.modal;
  assert.equal(resolveLayout(item, card, "adult", "modal").zoom, 120);
});
