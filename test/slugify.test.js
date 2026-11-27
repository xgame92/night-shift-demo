import { test } from "node:test";
import assert from "node:assert/strict";

import { slugify } from "../src/index.js";

test("lowercases the text", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("turns spaces into separators", () => {
  assert.equal(slugify("the quick brown fox"), "the-quick-brown-fox");
});

test("removes punctuation", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
});

test("collapses repeated spaces into one separator", () => {
  assert.equal(slugify("one    two"), "one-two");
});

test("collapses mixed punctuation runs into one separator", () => {
  assert.equal(slugify("rock -- & -- roll"), "rock-roll");
});

test("trims separators at both ends", () => {
  assert.equal(slugify("  --Hello World--  "), "hello-world");
});

test("strips accents", () => {
  assert.equal(slugify("Café"), "cafe");
});

test("strips accents across several words", () => {
  assert.equal(slugify("Crème brûlée"), "creme-brulee");
});

test("supports a custom separator", () => {
  assert.equal(slugify("Hello World", { separator: "_" }), "hello_world");
});

test("supports a multi-character separator", () => {
  assert.equal(slugify("Hello big World", { separator: "--" }), "hello--big--world");
});

test("returns the whole slug when maxLength is large enough", () => {
  assert.equal(slugify("the quick brown fox", { maxLength: 50 }), "the-quick-brown-fox");
});

test("cuts at the last separator that fits", () => {
  assert.equal(slugify("the quick brown fox", { maxLength: 12 }), "the-quick");
});

test("never cuts inside a word", () => {
  assert.equal(slugify("alpha beta gamma", { maxLength: 8 }), "alpha");
});

test("keeps a slug that is exactly maxLength long", () => {
  assert.equal(slugify("alpha beta", { maxLength: 10 }), "alpha-beta");
});

test("rejects a negative maxLength", () => {
  assert.throws(() => slugify("Hello world", { maxLength: -1 }), RangeError);
});

test("rejects a fractional maxLength", () => {
  assert.throws(() => slugify("Hello world", { maxLength: 2.5 }), RangeError);
});

test("rejects a non-numeric maxLength", () => {
  assert.throws(() => slugify("Hello world", { maxLength: "5" }), RangeError);
});

test("allows maxLength of 0, which returns an empty string", () => {
  assert.equal(slugify("Hello world", { maxLength: 0 }), "");
});

test("returns an empty string for an empty string", () => {
  assert.equal(slugify(""), "");
});

test("returns an empty string when there is nothing to keep", () => {
  assert.equal(slugify("!!! ???"), "");
});
