import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { z } from "zod";

import { tryparse } from "../src/try-parse.ts";

describe("tryparse.ts", () => {
  describe("zod", () => {
    const schema = z.object({
      hello: z.string(),
    });
    it("Should fail with a zod schema", () => {
      const result = tryparse(schema, "fails");

      assert.equal(result.success, false);
    });

    it("should work with valid data object", () => {
      const result = tryparse(schema, { hello: "works" });

      assert.equal(result.success, true);
      if (result.success) {
        assert.equal(result.data.hello, "works");
      }
    });
  });

  describe("JSON", () => {
    const jsonString =
      '{"name":"John Doe","age":30,"isEmployed":true,"address":{"street":"123 Main St","city":"Anytown","zipcode":"12345"},"skills":["JavaScript","TypeScript","Python"]}';
    const faultyJsonString =
      '{"name":"John Doe","age":30,"isEmployed":true,"address":{"street":"123 Main St","city":"Anytown","zipcode":"12345","skills":["JavaScript","TypeScript","Python"]}';

    it("should work with valid json string", () => {
      const result = tryparse(JSON, jsonString);

      assert.equal(result.success, true);
      if (result.success) {
        assert.equal(result.data.name, "John Doe");
      }
    });

    it("should error when parsing invalid string", () => {
      const result = tryparse(JSON, faultyJsonString);

      assert.equal(result.success, false);

      if (!result.success) {
        assert.notEqual(result.error, undefined);
      }
    });
  });
});
