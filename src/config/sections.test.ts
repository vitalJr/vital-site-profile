import { describe, expect, it } from "vitest";
import { sectionIndex, sections, type SectionId } from "./sections";

describe("sections config", () => {
  it("has unique ids", () => {
    const ids = [...sections];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("returns a zero-padded, 1-based index", () => {
    expect(sectionIndex("about")).toBe("01");
    expect(sectionIndex("contact")).toBe(String(sections.length).padStart(2, "0"));
  });

  it("throws for an unknown id", () => {
    expect(() => sectionIndex("nope" as SectionId)).toThrow(/Unknown section/);
  });
});
