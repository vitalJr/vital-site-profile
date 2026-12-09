import { describe, expect, it } from "vitest";
import { z } from "zod";
import { validate } from "./validate";

describe("validate", () => {
  const schema = z.object({ n: z.number() });

  it("returns the data untouched when valid", () => {
    const data = { n: 1 };
    expect(validate(schema, data, "thing")).toBe(data);
  });

  it("throws a readable error when invalid", () => {
    expect(() => validate(schema, { n: "x" }, "thing")).toThrow(/Invalid thing:\n {2}• n:/);
  });
});
