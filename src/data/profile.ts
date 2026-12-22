// Facts that are the same in every language: names, dates, links, tech names.
// Translatable text (titles, descriptions, highlights…) lives in src/i18n/dictionaries/<locale>.ts,
// keyed by the ids used here — TypeScript makes sure every id has a translation.
// Everything is validated with Zod at load time: invalid data fails the build.

import { validate } from "@/lib/validate";
import {
  coreStackSchema,
  experienceSchema,
  learningSchema,
  profileSchema,
  projectSchema,
  skillGroupSchema,
} from "./schema";
import { z } from "zod";

export const profile = validate(
  profileSchema,
  {
    name: "Vital Camilo",
    fullName: "Vital Camilo da Silva Junior",
    location: "Porto, Portugal",
    coords: "41.1579° N, 8.6291° W",
    timezone: "Europe/Lisbon",
    email: "vital_junior_@hotmail.com",
    linkedin: "https://www.linkedin.com/in/vital-camilo-86168371",
    linkedinHandle: "in/vital-camilo",
    careerStart: "01/2019",
    available: true,
    appStoresShipped: 2,
    languages: [
      { id: "pt", level: "native" },
      { id: "en", level: "advanced" },
    ],
    // Shown in the hero's code card.
    terminal: { stack: ["TS", "Node", "React", "Vue"], mobile: ["React Native"] },
  },
  "profile",
);

export const experience = validate(
  experienceSchema,
  [
    {
      id: "korber",
      company: "Körber Digital",
      country: "PT",
      start: "05/2023",
      end: null,
      stack: ["Vue", "React", "Next.js", "Vite", "TanStack Query", "Redux Toolkit", "Node.js", "Vitest", "Jest"],
    },
    {
      id: "celfocus",
      company: "Celfocus",
      country: "PT",
      start: "03/2021",
      end: "05/2023",
      stack: ["TypeScript", "React", "React Native", "Node.js", "styled-components"],
    },
    {
      id: "natixis",
      company: "Natixis",
      country: "PT",
      start: "02/2020",
      end: "03/2021",
      stack: ["React", "Angular 9", "Redux", "Node.js"],
    },
    {
      id: "logique",
      company: "Logique Sistemas",
      country: "BR",
      start: "01/2019",
      end: "02/2020",
      stack: ["Node.js", "Angular 6", "Oracle"],
    },
  ] as const,
  "experience",
);
export type Role = (typeof experience)[number];
export type RoleId = Role["id"];

export const education = {
  school: "Maurício de Nassau University",
  year: "2017",
};

export const learning = validate(
  learningSchema,
  {
    started: "2026",
    topics: [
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
    ],
    courses: [
      {
        id: "genai-nodejs",
        title: "Generative AI for NodeJs: OpenAI, LangChain - TypeScript",
        status: "in-progress",
        // progress: 40, // ← set a 0–100 value to show real progress
      },
      {
        id: "ai-code",
        title: "AI Coder: Complete Claude Code & Coding Agents Course",
        status: "completed",
        completedOn: "12/2026",
        skills: [
          "agent-assisted-dev",
          "subagent-orchestration",
          "hooks-automation",
          "mcp-integration",
          "ai-code-review",
          "cloud-agents",
          "git-docker",
        ],
      },
    ],
  } as const,
  "learning",
);
export type Course = z.infer<typeof learningSchema>["courses"][number];
export type CourseSkillId = Extract<(typeof learning.courses)[number], { skills: readonly string[] }>["skills"][number];

// The core stack — highlighted at the top of the Toolkit section.
export const coreStack = validate(
  coreStackSchema,
  [
    { name: "TypeScript", noteId: "typed" },
    { name: "Node.js", noteId: "services" },
    { name: "React", noteId: "web" },
    { name: "React Native", noteId: "mobile" },
    { name: "Vue", noteId: "web" },
    { name: "Next.js", noteId: "fullstack" },
  ] as const,
  "coreStack",
);
export type CoreNoteId = (typeof coreStack)[number]["noteId"];

export const skills = validate(
  z.array(skillGroupSchema),
  [
    { id: "languages", items: ["TypeScript", "JavaScript", "Node.js"] },
    { id: "frameworks", items: ["React", "React Native", "Vue", "Next.js", "Vite", "Angular"] },
    { id: "state", items: ["Redux", "Redux Toolkit", "TanStack Query", "Zod"] },
    { id: "styling", items: ["styled-components", "CSS", "SCSS"] },
    { id: "testing", items: ["Jest", "Vitest"] },
    { id: "tools", items: ["Git", "GitHub", "Oracle"] },
  ] as const,
  "skills",
);
export type SkillGroupId = (typeof skills)[number]["id"];

// Portfolio. Set `caseStudy: true` and add the write-up to the dictionaries' `caseStudies`
// to publish a page at /[lang]/work/[slug].
export const projects = validate(
  z.array(projectSchema),
  [
    {
      slug: "prosa",
      tags: ["React Native", "Expo", "Firebase", "TypeScript"],
      year: "2026",
      status: "in-progress",
      caseStudy: false,
      image: { src: "/images/projects/prosa-login.webp", width: 780, height: 1200 },
    },
    {
      slug: "cross-platform",
      tags: ["React Native", "TanStack Query", "CI/CD"],
      status: "in-progress",
      caseStudy: false,
    },
    { slug: "type-safe-web", tags: ["Next.js", "TypeScript", "Zod"], status: "planned", caseStudy: false },
    { slug: "testing-playbook", tags: ["Vue", "Vite", "Vitest"], status: "planned", caseStudy: false },
  ] as const,
  "projects",
);
export type ProjectSlug = (typeof projects)[number]["slug"];
/** General project shape (any status / optional link), with the slug narrowed to real projects. */
export type Project = Omit<z.output<typeof projectSchema>, "slug" | "tags"> & {
  slug: ProjectSlug;
  tags: readonly string[];
};

export const principleIds = ["ship", "state", "tested"] as const;
export type PrincipleId = (typeof principleIds)[number];
