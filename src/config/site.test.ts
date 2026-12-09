import { describe, expect, it } from "vitest";
import { getSiteUrl } from "./site";

describe("getSiteUrl", () => {
  it("prefers NEXT_PUBLIC_SITE_URL", () => {
    expect(getSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://a.dev", VERCEL_PROJECT_PRODUCTION_URL: "b.dev" }).href).toBe(
      "https://a.dev/",
    );
  });

  it("falls back to the Vercel production domain, then localhost", () => {
    expect(getSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "b.dev" }).href).toBe("https://b.dev/");
    expect(getSiteUrl({}).href).toBe("http://localhost:3000/");
  });
});
