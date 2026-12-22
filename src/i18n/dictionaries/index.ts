import type { Locale } from "../config";
import en, { type Dictionary } from "./en";
import pt from "./pt";
import type { CoreNoteId, CourseSkillId, PrincipleId, ProjectSlug, RoleId, SkillGroupId } from "@/data/profile";
import type { SectionId } from "@/config/sections";

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { en, pt };

/** Synchronous lookup — used by Server Components and tests. */
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

// ---- Compile-time checks: every id in src/data/profile.ts must have copy in the dictionary. ----
type Covers<Keys extends string, T> = [Keys] extends [keyof T] ? true : { missingKeys: Exclude<Keys, keyof T> };
const assert = <T extends true>() => undefined as unknown as T;
void assert<Covers<RoleId, Dictionary["journey"]["roles"]>>();
void assert<Covers<ProjectSlug, Dictionary["work"]["projects"]>>();
void assert<Covers<SkillGroupId, Dictionary["stack"]["groups"]>>();
void assert<Covers<CoreNoteId, Dictionary["stack"]["notes"]>>();
void assert<Covers<PrincipleId, Dictionary["about"]["principles"]>>();
void assert<Covers<SectionId, Dictionary["nav"]["labels"]>>();
void assert<Covers<CourseSkillId, Dictionary["learning"]["skills"]>>();
