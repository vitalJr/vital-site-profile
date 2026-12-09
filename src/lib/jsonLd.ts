import { coreStack, experience, profile } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";

/** schema.org Person for the home page (rich results in search engines). */
export function personJsonLd(t: Dictionary, url: string) {
  const current = experience.find((r) => r.end === null);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    alternateName: profile.name,
    jobTitle: t.profile.role,
    description: t.meta.description,
    url,
    email: `mailto:${profile.email}`,
    sameAs: [profile.linkedin],
    address: { "@type": "PostalAddress", addressLocality: profile.location.split(",")[0], addressCountry: "PT" },
    ...(current && { worksFor: { "@type": "Organization", name: current.company } }),
    knowsAbout: coreStack.map((c) => c.name),
  };
}

/** JSON for a <script type="application/ld+json">, with `<` escaped to prevent script injection. */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
