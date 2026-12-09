import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/profile";
import { hasLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";
import CaseStudy from "@/components/views/CaseStudy";

// Only case studies that exist (caseStudy: true + copy in every dictionary) are generated.
export const dynamicParams = false;

function findCaseStudy(lang: Locale, slug: string) {
  const project = projects.find((p) => p.slug === slug && p.caseStudy);
  const t = getDictionary(lang).work;
  const content = t.caseStudies[slug];
  return project && content ? { project, content, copy: t.projects[project.slug], t } : null;
}

export function generateStaticParams() {
  return projects
    .filter((p) => p.caseStudy && locales.every((l) => getDictionary(l).work.caseStudies[p.slug]))
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const found = findCaseStudy(lang, slug);
  if (!found) notFound();
  return { ...pageMetadata(lang, { path: `/work/${slug}`, title: found.copy.title }), description: found.copy.summary };
}

export default async function CaseStudyPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const found = findCaseStudy(lang, slug);
  if (!found) notFound();
  return <CaseStudy lang={lang} {...found} />;
}
