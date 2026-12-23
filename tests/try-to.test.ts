import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { tryto } from "../src/try-to.ts";

describe("tryto.ts", () => {
  // Test 1: Basic successful case with direct values
  it("returns input when it is a non-function value", () => {
    assert.equal(tryto("hello", "fallback"), "hello");
  });

  // Test 2: Basic fallback case with direct values
  it("returns fallback when input function throws", () => {
    assert.equal(
      tryto(() => {
        throw new Error("Test error");
      }, "fallback"),
      "fallback",
    );
  });

  // Test 3: Successful case with input function
  it("returns result of input function when it succeeds", () => {
    assert.equal(
      tryto(() => "success", "fallback"),
      "success",
    );
  });

  // Test 4: Fallback case with fallback function
  it("calls fallback function when input throws", () => {
    assert.equal(
      tryto(
        () => {
          throw new Error("Test error");
        },
        () => "fallback result",
      ),
      "fallback result",
    );
  });

  // Test 5: Handling null input
  it("returns null input directly", () => {
    assert.equal(tryto(null, "fallback"), null);
  });

  // Test 6: Handling undefined input
  it("returns undefined input directly", () => {
    assert.equal(tryto(undefined, "fallback"), undefined);
  });

  // Test 7: Handling numeric input
  it("returns numeric input directly", () => {
    assert.equal(tryto(42, "fallback"), 42);
  });

  // Test 8: Handling boolean input
  it("returns boolean input directly", () => {
    assert.equal(tryto(false, "fallback"), false);
  });

  // Test 9: Complex object as input
  it("returns complex object input directly", () => {
    const complexObject = { a: 1, b: "test" };
    assert.deepEqual(tryto(complexObject, "fallback"), complexObject);
  });

  // Test 10: Async function as input (assuming tryto doesn't handle promises)
  it("returns promise from async function without resolving", () => {
    const result = tryto(async () => "async result", "fallback");
    assert.ok(result instanceof Promise);
  });
});
