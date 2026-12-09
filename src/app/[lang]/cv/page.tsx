import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";
import { siteUrl } from "@/config/site";
import CvDocument from "@/components/views/CvDocument";

export const revalidate = 86400;

export async function generateMetadata({ params }: PageProps<"/[lang]/cv">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return pageMetadata(lang, { path: "/cv", title: getDictionary(lang).cv.title });
}

export default async function CvPage({ params }: PageProps<"/[lang]/cv">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <CvDocument lang={lang} t={getDictionary(lang)} siteUrl={new URL(`/${lang}`, siteUrl).href} />;
}
