import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { safetry } from "../src/safe-try.ts";

describe("safe-try.ts", () => {
  const RESPONSE = 123;
  const ERROR = "Test Error";
  const VALID_PROMISE = new Promise<number>((r) => r(RESPONSE));
  const FAILING_PROMISE = new Promise<number>((_, r) => r());
  const VALID_ASYNC = async () => new Promise<number>((r) => r(RESPONSE));
  const FAILING_ASYNC = () => {
    throw new Error(ERROR);
  };
  function NO_ERROR_SYNC() {
    throw "not an error";
  }
  const VALID_SYNC = () => RESPONSE;
  const FAILING_SYNC = (): number => {
    throw new Error(ERROR);
  };

  it("should test if a valid promise is being handled", async () => {
    const result = await safetry(VALID_PROMISE);

    assert.equal(result.success, true);

    if (result.success) {
      assert.equal(result.data, RESPONSE);
    }
  });

  it("should throw TypeError if the error is not of type Error", async () => {
    const result = safetry(NO_ERROR_SYNC);
    assert.equal(result.success, false);
    if (!result.success) {
      assert.ok(result.error instanceof TypeError);
    }
  });

  it("should test if the rejected promise has an error object if the success is false", async () => {
    const result = await safetry(FAILING_PROMISE);
    assert.equal(result.success, false);

    if (!result.success) {
      assert.ok(result.error instanceof Error);
    }
  });

  it("should have an error object if the success is false with async functions", async () => {
    const result = await safetry(FAILING_ASYNC);
    assert.equal(result.success, false);

    if (!result.success) {
      assert.ok(result.error instanceof Error);
      assert.equal(result.error.message, ERROR);
    }
  });

  it("should work for function class", async () => {
    const result = safetry(new Function());
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data, undefined);
    }
  });

  it("should test if a valid async function is being handled", async () => {
    const result = await safetry(VALID_ASYNC);

    assert.equal(result.success, true);

    if (result.success) {
      assert.equal(result.data, RESPONSE);
    }
  });

  it("should have an error object if the success is false with sync function", async () => {
    const result = safetry(FAILING_SYNC);
    assert.equal(result.success, false);

    if (!result.success) {
      assert.ok(result.error instanceof Error);
      assert.equal(result.error.message, ERROR);
    }
  });

  it("should test if a valid sync function is being handled", async () => {
    const result = safetry(VALID_SYNC);

    assert.equal(result.success, true);

    if (result.success) {
      assert.equal(result.data, RESPONSE);
    }
  });
});
