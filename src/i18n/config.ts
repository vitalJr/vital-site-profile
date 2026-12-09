export const locales = ["en", "pt"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** BCP 47 tags for <html lang>, Intl formatting and Open Graph. */
export const localeTags: Record<Locale, { html: string; intl: string; og: string }> = {
  en: { html: "en", intl: "en-GB", og: "en_GB" },
  pt: { html: "pt-PT", intl: "pt-PT", og: "pt_PT" },
};

export const otherLocale = (locale: Locale): Locale => (locale === "en" ? "pt" : "en");

/**
 * Picks the best supported locale from an Accept-Language header.
 * Respects q-weights; falls back to the default locale.
 */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return defaultLocale;
  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { base: tag.split("-")[0], q: q ? Number(q.slice(2)) : 1, index };
    })
    .filter((l) => l.base && !Number.isNaN(l.q) && l.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);
  return ranked.map((l) => l.base).find(hasLocale) ?? defaultLocale;
}

/** Replaces `{name}` placeholders: format("Hi {who}", { who: "Ana" }) → "Hi Ana". */
export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}
