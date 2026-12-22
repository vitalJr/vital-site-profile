import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { coreStack, experience, learning, projects, skills } from "./profile";
import { courseSchema, experienceSchema, learningSchema, projectSchema } from "./schema";

describe("profile data", () => {
  it("has unique keys where they are used as React keys", () => {
    const unique = (xs: readonly string[]) => new Set(xs).size === xs.length;
    expect(unique(experience.map((r) => r.id))).toBe(true);
    expect(unique(projects.map((p) => p.slug))).toBe(true);
    expect(unique(skills.map((s) => s.id))).toBe(true);
    expect(unique(coreStack.map((c) => c.name))).toBe(true);
    expect(unique(learning.topics)).toBe(true);
  });

  it("lists the in-progress course topics in order (FR-004)", () => {
    expect(learning.topics).toEqual([
      "Node.js",
      "TypeScript",
      "OpenAI API",
      "Function Calling",
      "LangChain",
      "RAG",
      "Embeddings",
      "Pinecone",
      "ChromaDB",
      "Hugging Face",
      "Docker",
    ]);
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

describe("course skills (BR-001 to BR-004)", () => {
  const completedCourse = { id: "c", title: "C", status: "completed", completedOn: "12/2026" };
  const isValidCourse = (courseFields: object) =>
    courseSchema.safeParse({ ...completedCourse, ...courseFields }).success;

  it("are optional", () => {
    expect(isValidCourse({})).toBe(true);
  });

  it("accept up to 8 unique kebab-case ids on a completed course", () => {
    expect(isValidCourse({ skills: ["git-docker"] })).toBe(true);
    expect(isValidCourse({ skills: ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"] })).toBe(true);
  });

  it.each([
    ["skills on a course in progress", { status: "in-progress", completedOn: undefined, skills: ["git-docker"] }],
    ["an empty list", { skills: [] }],
    ["more than 8 skills", { skills: ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"] }],
    ["a repeated id", { skills: ["git-docker", "git-docker"] }],
    ["an id with capitals", { skills: ["Git-Docker"] }],
    ["an id with spaces", { skills: ["git docker"] }],
  ])("reject %s", (_caseName, invalidCourseFields) => {
    expect(isValidCourse(invalidCourseFields)).toBe(false);
  });

  it("accept the real learning data", () => {
    expect(learningSchema.safeParse(learning).success).toBe(true);
  });
});

describe("project image (BR-001, BR-002)", () => {
  const project = { slug: "p", tags: [], status: "live" };
  const projectImage = { src: "/images/projects/p-screen.webp", width: 780, height: 1200 };
  const isValidProject = (projectFields: object) => projectSchema.safeParse({ ...project, ...projectFields }).success;

  it("is optional", () => {
    expect(isValidProject({})).toBe(true);
  });

  it("accepts a local file in /images/projects/ with positive integer sizes", () => {
    expect(isValidProject({ image: projectImage })).toBe(true);
  });

  it.each([
    ["a zero width", { width: 0 }],
    ["a fractional width", { width: 1.5 }],
    ["a negative height", { height: -1 }],
    ["an external url", { src: "https://example.com/images/projects/p.webp" }],
    ["another folder", { src: "/work/p.png" }],
    ["a relative path", { src: "images/projects/p.webp" }],
    ["a path that leaves the folder", { src: "/images/projects/../p.webp" }],
  ])("rejects %s", (_caseName, invalidImageFields) => {
    expect(isValidProject({ image: { ...projectImage, ...invalidImageFields } })).toBe(false);
  });
});

/** Reads the pixel size from a WebP (VP8, VP8L, VP8X) or PNG header. */
function readImageDimensions(imageBytes: Buffer): { width: number; height: number } {
  if (imageBytes.toString("ascii", 1, 4) === "PNG") {
    return { width: imageBytes.readUInt32BE(16), height: imageBytes.readUInt32BE(20) };
  }
  const webpChunkType = imageBytes.toString("ascii", 12, 16);
  if (webpChunkType === "VP8 ") {
    return { width: imageBytes.readUInt16LE(26) & 0x3fff, height: imageBytes.readUInt16LE(28) & 0x3fff };
  }
  if (webpChunkType === "VP8L") {
    const packedSize = imageBytes.readUInt32LE(21);
    return { width: (packedSize & 0x3fff) + 1, height: ((packedSize >>> 14) & 0x3fff) + 1 };
  }
  if (webpChunkType === "VP8X") {
    return { width: imageBytes.readUIntLE(24, 3) + 1, height: imageBytes.readUIntLE(27, 3) + 1 };
  }
  throw new Error(`Unsupported image format (${webpChunkType})`);
}

describe("project image files (STEP-03, BR-002, BR-007)", () => {
  const MAX_PROJECT_IMAGE_BYTES = 200 * 1024;
  const projectsWithImage = projects.flatMap((project) => ("image" in project ? [project] : []));

  it("there is at least one project with an image", () => {
    expect(projectsWithImage.length).toBeGreaterThan(0);
  });

  it.each(projectsWithImage)("$slug: the file exists, is light and matches the declared size", ({ slug, image }) => {
    const imagePath = join(process.cwd(), "public", image.src);
    expect(image.src.startsWith(`/images/projects/${slug}-`)).toBe(true);
    expect(statSync(imagePath).size).toBeLessThanOrEqual(MAX_PROJECT_IMAGE_BYTES);
    expect(readImageDimensions(readFileSync(imagePath))).toEqual({ width: image.width, height: image.height });
  });
});
