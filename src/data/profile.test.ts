import { describe, expect, it } from "vitest";
import { coreStack, experience, learning, projects, skills } from "./profile";
import { experienceSchema, learningSchema, projectSchema } from "./schema";

describe("profile data", () => {
  it("has unique keys where they are used as React keys", () => {
    const unique = (xs: readonly string[]) => new Set(xs).size === xs.length;
    expect(unique(experience.map((r) => r.id))).toBe(true);
    expect(unique(projects.map((p) => p.slug))).toBe(true);
    expect(unique(skills.map((s) => s.id))).toBe(true);
    expect(unique(coreStack.map((c) => c.name))).toBe(true);
    expect(unique(learning.topics)).toBe(true);
  });

  it("no longer lists Java", () => {
    const all = [...skills.flatMap((s) => s.items), ...experience.flatMap((r) => r.stack)];
    expect(all).not.toContain("Java");
  });
});

describe("schemas reject bad content", () => {
  const role = { id: "a", company: "A", country: "PT", start: "01/2020", end: "01/2021", stack: ["React"] };

  it("invalid dates", () => {
    expect(experienceSchema.safeParse([{ ...role, start: "13/2020" }]).success).toBe(false);
    expect(experienceSchema.safeParse([{ ...role, start: "2020-01" }]).success).toBe(false);
  });

  it("end before start", () => {
    expect(experienceSchema.safeParse([{ ...role, end: "12/2019" }]).success).toBe(false);
  });

  it("two current roles, wrong order or duplicate ids", () => {
    const current = { ...role, end: null };
    expect(experienceSchema.safeParse([current, { ...current, id: "b" }]).success).toBe(false);
    expect(experienceSchema.safeParse([role, { ...role, id: "b", start: "05/2020" }]).success).toBe(false);
    expect(experienceSchema.safeParse([role, role]).success).toBe(false);
  });

  it("progress outside 0–100 and bad project urls", () => {
    const course = { id: "c", title: "C", status: "in-progress", progress: 120 };
    expect(learningSchema.safeParse({ started: "2026", topics: ["x"], courses: [course] }).success).toBe(false);
    expect(projectSchema.safeParse({ slug: "p", tags: [], status: "live", href: "not a url" }).success).toBe(false);
  });

  it("accepts the real data", () => {
    expect(experienceSchema.safeParse(experience).success).toBe(true);
  });
});
