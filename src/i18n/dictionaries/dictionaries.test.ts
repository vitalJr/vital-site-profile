import { describe, expect, it } from "vitest";
import { dictionaries } from ".";

/** Flattens an object into "a.b.c" paths, treating arrays as leaves with their length. */
function shape(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) return [`${prefix}[${value.length}]`];
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => shape(v, prefix ? `${prefix}.${k}` : k));
  }
  return [prefix];
}

describe("dictionaries", () => {
  it("pt has exactly the same keys and list lengths as en", () => {
    expect(shape(dictionaries.pt).sort()).toEqual(shape(dictionaries.en).sort());
  });

  it("has no empty strings", () => {
    for (const [locale, dict] of Object.entries(dictionaries)) {
      const empty: string[] = [];
      const walk = (v: unknown, path: string) => {
        if (typeof v === "string" && v.trim() === "") empty.push(path);
        else if (v && typeof v === "object") Object.entries(v).forEach(([k, c]) => walk(c, `${path}.${k}`));
      };
      walk(dict, locale);
      expect(empty).toEqual([]);
    }
  });
});
