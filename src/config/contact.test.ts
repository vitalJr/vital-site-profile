import { describe, expect, it } from "vitest";
import { isContactFormEnabled } from "./contact";

describe("isContactFormEnabled", () => {
  it("is on only when a Resend key is configured", () => {
    expect(isContactFormEnabled({})).toBe(false);
    expect(isContactFormEnabled({ RESEND_API_KEY: "re_123" })).toBe(true);
  });
});
