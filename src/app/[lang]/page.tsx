import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";
import { siteUrl } from "@/config/site";
import { isContactFormEnabled } from "@/config/contact";
import { personJsonLd } from "@/lib/jsonLd";
import HomeView from "@/components/views/HomeView";
import JsonLd from "@/components/ui/JsonLd";

// Static, re-generated daily (ISR) so "years of experience", durations and the © year stay current.
export const revalidate = 86400;

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return pageMetadata(lang);
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <JsonLd data={personJsonLd(t, new URL(`/${lang}`, siteUrl).href)} />
      <HomeView lang={lang} t={t} formEnabled={isContactFormEnabled()} />
    </>
  );
}
