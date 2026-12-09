import { describe, expect, it } from "vitest";
import en from "@/i18n/dictionaries/en";
import { profile } from "@/data/profile";
import { personJsonLd, serializeJsonLd } from "./jsonLd";

describe("personJsonLd", () => {
  it("describes the person with schema.org fields", () => {
    const ld = personJsonLd(en, "https://example.dev/en");
    expect(ld).toMatchObject({
      "@type": "Person",
      name: profile.fullName,
      jobTitle: en.profile.role,
      url: "https://example.dev/en",
      sameAs: [profile.linkedin],
      worksFor: { name: "Körber Digital" },
    });
    expect(ld.knowsAbout).toContain("TypeScript");
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so the payload can't close the script tag", () => {
    expect(serializeJsonLd({ x: "</script><script>alert(1)</script>" })).not.toContain("<");
  });
});
