import { describe, expect, it } from "vitest";
import { format, hasLocale, negotiateLocale, otherLocale } from "./config";

describe("negotiateLocale", () => {
  it.each([
    [null, "en"],
    ["", "en"],
    ["pt-PT,pt;q=0.9,en;q=0.8", "pt"],
    ["pt-BR", "pt"],
    ["en-US,en;q=0.9,pt;q=0.8", "en"],
    ["fr-FR,fr;q=0.9,pt;q=0.5", "pt"],
    ["fr,de", "en"],
    ["en;q=0.4,pt;q=0.6", "pt"],
    ["pt;q=0", "en"],
  ])("%s → %s", (header, expected) => {
    expect(negotiateLocale(header)).toBe(expected);
  });
});

describe("helpers", () => {
  it("hasLocale narrows supported locales", () => {
    expect(hasLocale("pt")).toBe(true);
    expect(hasLocale("fr")).toBe(false);
  });

  it("otherLocale toggles", () => {
    expect(otherLocale("en")).toBe("pt");
    expect(otherLocale("pt")).toBe("en");
  });

  it("format fills placeholders and leaves unknown ones", () => {
    expect(format("{n}+ years, {x}", { n: 7 })).toBe("7+ years, {x}");
  });
});
