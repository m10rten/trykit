import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { Pipeline, pipeline } from "../src/pipe.ts";

// Reusable test functions
const add1 = (n: number) => n + 1;
const multiply2 = (n: number) => n * 2;
const toString = (n: number) => n.toString();
const asyncDouble = async (n: number) => n * 2;
const subtract3 = (n: number) => n - 3;
const sum = (a: number, b: number) => a + b;

describe("Pipeline", () => {
  it("should execute synchronous actions in order", () => {
    const p = pipeline(add1).pipe(multiply2).pipe(toString);
    const result = p.execute(5);
    assert.equal(result, "12");
  });

  it("should handle a single action", () => {
    const p = pipeline(multiply2);
    const result = p.execute(3);
    assert.equal(result, 6);
  });

  it("should pass multiple arguments to the initial function", () => {
    const p = pipeline(sum).pipe(multiply2);
    const result = p.execute(3, 4);
    assert.equal(result, 14);
  });

  it("should execute multiple synchronous actions", () => {
    const p = pipeline(add1).pipe(multiply2).pipe(subtract3);
    const result = p.execute(5);
    assert.equal(result, 9);
  });
});

describe("AsyncPipeline", () => {
  it("should execute asynchronous actions in order", async () => {
    const p = pipeline(add1).pipe(asyncDouble).pipe(toString);
    const result = await p.execute(5);
    assert.equal(result, "12");
  });

  it("should handle mixed sync and async actions", async () => {
    const p = pipeline(add1).pipe(asyncDouble).pipe(subtract3).pipe(asyncDouble);
    const result = await p.execute(5);
    assert.equal(result, 18);
  });

  it("should handle errors in async actions", async () => {
    const asyncError = async () => {
      throw new Error("Async error");
    };
    const p = pipeline(asyncError);
    await assert.rejects(p.execute(), /Async error/);
  });
});

describe("pipeline helper function", () => {
  it("should create a Pipeline instance", () => {
    const p = pipeline(add1);
    assert.ok(p instanceof Pipeline);
  });

  it("should allow chaining with pipe method", () => {
    const p = pipeline(add1).pipe(multiply2);
    assert.equal(p.execute(3), 8);
  });
});
