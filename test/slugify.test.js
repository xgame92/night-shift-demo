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

test("keeps digits", () => {
  assert.equal(slugify("Top 10 tips"), "top-10-tips");
  assert.equal(slugify("Windows 11 review"), "windows-11-review");
});

test("supports a custom separator", () => {
  assert.equal(slugify("Hello World", { separator: "_" }), "hello_world");
});

test("supports a multi-character separator", () => {
  assert.equal(slugify("Hello big World", { separator: "--" }), "hello--big--world");
});

test("rejects a non-string separator", () => {
  assert.throws(
    () => slugify("a b", { separator: 5 }),
    new TypeError("slugify expects separator to be a string, got number"),
  );
  assert.throws(
    () => slugify("a b", { separator: null }),
    new TypeError("slugify expects separator to be a string, got null"),
  );
});

test("allows an empty separator", () => {
  assert.equal(slugify("a b", { separator: "" }), "ab");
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
  assert.throws(
    () => slugify("a b", { maxLength: -1 }),
    new RangeError("slugify expects maxLength to be a whole number of 0 or more, got -1"),
  );
});

test("rejects a fractional maxLength", () => {
  assert.throws(
    () => slugify("a b", { maxLength: 2.5 }),
    new RangeError("slugify expects maxLength to be a whole number of 0 or more, got 2.5"),
  );
});

test("allows a maxLength of 0", () => {
  assert.equal(slugify("a b", { maxLength: 0 }), "");
});

test("returns an empty string for an empty string", () => {
  assert.equal(slugify(""), "");
});

test("returns an empty string when there is nothing to keep", () => {
  assert.equal(slugify("!!! ???"), "");
});
