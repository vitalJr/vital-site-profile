import { describe, expect, it } from "vitest";
import robots from "./robots";
import sitemap from "./sitemap";

describe("metadata routes", () => {
  it("sitemap lists every page in every language with hreflang alternates", () => {
    const entries = sitemap();
    const urls = entries.map((e) => new URL(e.url).pathname);
    expect(urls).toEqual(expect.arrayContaining(["/en", "/pt", "/en/cv", "/pt/cv"]));
    expect(entries[0].alternates?.languages).toHaveProperty("pt-PT");
  });

  it("robots allows everything and points to the sitemap", () => {
    const r = robots();
    expect(r.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(r.sitemap).toMatch(/\/sitemap\.xml$/);
  });
});
