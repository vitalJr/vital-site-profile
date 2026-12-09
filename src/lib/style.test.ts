import { describe, expect, it } from "vitest";
import { cx, revealDelay } from "./style";

describe("style helpers", () => {
  it("revealDelay sets the --d custom property", () => {
    expect(revealDelay(120)).toEqual({ "--d": "120ms" });
  });

  it("cx joins truthy class names", () => {
    expect(cx("a", false, "b", null, undefined, "c")).toBe("a b c");
  });
});
