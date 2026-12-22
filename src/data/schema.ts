import { z } from "zod";

/** "MM/YYYY", e.g. "05/2023". */
export const monthYear = z.string().regex(/^(0[1-9]|1[0-2])\/\d{4}$/, "Expected MM/YYYY");

const toMonths = (v: string) => {
  const [m, y] = v.split("/").map(Number);
  return y * 12 + m;
};

export const profileSchema = z.object({
  name: z.string().min(1),
  fullName: z.string().min(1),
  location: z.string().min(1),
  coords: z.string().min(1),
  timezone: z.string().min(1),
  email: z.email(),
  linkedin: z.url(),
  linkedinHandle: z.string().min(1),
  careerStart: monthYear,
  available: z.boolean(),
  appStoresShipped: z.number().int().nonnegative(),
  languages: z.array(z.object({ id: z.string(), level: z.enum(["native", "advanced", "intermediate"]) })),
  terminal: z.object({ stack: z.array(z.string()), mobile: z.array(z.string()) }),
});

export const roleSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    company: z.string().min(1),
    country: z.string().length(2),
    start: monthYear,
    end: monthYear.nullable(),
    stack: z.array(z.string()).min(1),
  })
  .refine((r) => r.end === null || toMonths(r.end) >= toMonths(r.start), { message: "end is before start" });

export const experienceSchema = z
  .array(roleSchema)
  .refine((roles) => roles.filter((r) => r.end === null).length <= 1, { message: "Only one current role allowed" })
  .refine((roles) => roles.every((r, i) => i === 0 || toMonths(roles[i - 1].start) >= toMonths(r.start)), {
    message: "Experience must be ordered newest first",
  })
  .refine((roles) => new Set(roles.map((r) => r.id)).size === roles.length, { message: "Duplicate role id" });

export const MAX_COURSE_SKILLS = 8;

export const courseSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    title: z.string().min(1),
    provider: z.string().optional(),
    url: z.url().optional(),
    status: z.enum(["in-progress", "completed"]),
    /** 0–100. Omit when unknown — the progress bar is then shown as indeterminate. */
    progress: z.number().min(0).max(100).optional(),
    completedOn: monthYear.optional(),
    /** Skill ids, shown in this order; their text lives in `learning.skills.<id>` in both dictionaries. */
    skills: z
      .array(z.string().regex(/^[a-z0-9-]+$/))
      .min(1)
      .max(MAX_COURSE_SKILLS)
      .readonly()
      .optional(),
  })
  .refine((course) => course.skills === undefined || course.status === "completed", {
    message: "Only completed courses can list skills",
    path: ["skills"],
  })
  .refine((course) => course.skills === undefined || new Set(course.skills).size === course.skills.length, {
    message: "Duplicate skill id",
    path: ["skills"],
  });

export const learningSchema = z.object({
  started: z.string().regex(/^\d{4}$/),
  topics: z.array(z.string()).min(1),
  courses: z.array(courseSchema),
});

/** A local screenshot served from public/images/projects/, with its real pixel size (prevents layout shift). */
export const projectImageSchema = z.object({
  src: z
    .string()
    .regex(/^\/images\/projects\/[a-z0-9-]+\.(webp|png|jpg|jpeg|avif)$/, "Expected /images/projects/<file>"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  tags: z.array(z.string()),
  year: z.string().optional(),
  /** External link (live demo / repo). */
  href: z.url().optional(),
  /** true when a case study page exists at /[lang]/work/[slug]. */
  caseStudy: z.boolean().default(false),
  status: z.enum(["live", "in-progress", "planned"]),
  /** Optional card image; its alt text lives in `work.projects.<slug>.imageAlt` in both dictionaries. */
  image: projectImageSchema.optional(),
});

export const skillGroupSchema = z.object({ id: z.string(), items: z.array(z.string()).min(1) });
export const coreStackSchema = z.array(z.object({ name: z.string(), noteId: z.string() })).min(1);
