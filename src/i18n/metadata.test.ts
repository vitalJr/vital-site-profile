import { describe, expect, it } from "vitest";
import pt from "./dictionaries/pt";
import { alternatesFor, pageMetadata } from "./metadata";

describe("metadata helpers", () => {
  it("builds canonical and hreflang alternates", () => {
    expect(alternatesFor("pt", "/cv")).toEqual({
      canonical: "/pt/cv",
      languages: { en: "/en/cv", "pt-PT": "/pt/cv", "x-default": "/en/cv" },
    });
  });

  it("localises title, description and Open Graph", () => {
    const m = pageMetadata("pt", { path: "/cv", title: "Curriculum Vitae" });
    expect(m.title).toBe("Curriculum Vitae — Vital Camilo");
    expect(m.description).toBe(pt.meta.description);
    expect(m.openGraph).toMatchObject({ locale: "pt_PT", alternateLocale: ["en_GB"], url: "/pt/cv" });
    expect(m.twitter).toMatchObject({ card: "summary_large_image" });
  });
});
