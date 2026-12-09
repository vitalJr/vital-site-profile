/**
 * Absolute site URL, used for canonical links, Open Graph, the sitemap and JSON-LD.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://vitalcamilo.dev).
 * On Vercel the production domain is picked up automatically.
 */
export function getSiteUrl(env: Record<string, string | undefined> = process.env): URL {
  const explicit = env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}

export const siteUrl = getSiteUrl();
