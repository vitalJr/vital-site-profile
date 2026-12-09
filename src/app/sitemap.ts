import type { MetadataRoute } from "next";
import { projects } from "@/data/profile";
import { siteUrl } from "@/config/site";
import { localeTags, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = projects
    .filter((p) => p.caseStudy && locales.every((l) => getDictionary(l).work.caseStudies[p.slug]))
    .map((p) => `/work/${p.slug}`);

  return ["", "/cv", ...caseStudies].flatMap((path) =>
    locales.map((lang) => ({
      url: new URL(`/${lang}${path}`, siteUrl).href,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [localeTags[l].html, new URL(`/${l}${path}`, siteUrl).href])),
      },
    })),
  );
}
