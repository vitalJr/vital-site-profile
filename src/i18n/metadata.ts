import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { siteUrl } from "@/config/site";
import { localeTags, locales, otherLocale, type Locale } from "./config";
import { getDictionary } from "./dictionaries";

/** Canonical + hreflang alternates for a path that exists in every locale, e.g. "" or "/cv". */
export function alternatesFor(lang: Locale, path = ""): Metadata["alternates"] {
  return {
    canonical: `/${lang}${path}`,
    languages: {
      ...Object.fromEntries(locales.map((l) => [localeTags[l].html, `/${l}${path}`])),
      "x-default": `/en${path}`,
    },
  };
}

/** Shared metadata for a localised page. */
export function pageMetadata(lang: Locale, { path = "", title }: { path?: string; title?: string } = {}): Metadata {
  const t = getDictionary(lang);
  const fullTitle = title ? `${title} — ${profile.name}` : t.meta.title;
  return {
    metadataBase: siteUrl,
    title: fullTitle,
    description: t.meta.description,
    authors: [{ name: profile.fullName, url: profile.linkedin }],
    alternates: alternatesFor(lang, path),
    openGraph: {
      type: "profile",
      url: `/${lang}${path}`,
      siteName: profile.name,
      title: fullTitle,
      description: t.meta.description,
      locale: localeTags[lang].og,
      alternateLocale: [localeTags[otherLocale(lang)].og],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: t.meta.description },
  };
}
