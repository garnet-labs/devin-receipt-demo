import assert from "node:assert/strict";
import test from "node:test";
import leftPad from "left-pad";

test("pads", () => {
  assert.equal(leftPad("7", 3, "0"), "007");
});

test("leaves strings already at target width unchanged", () => {
  assert.equal(leftPad("hello", 3, "0"), "hello");
});
