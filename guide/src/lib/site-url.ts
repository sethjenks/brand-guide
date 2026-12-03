/** Production origin for metadata, robots, and sitemap. */
const PRODUCTION_ORIGIN = "https://brand-guide-chi.vercel.app";

export function siteUrl(): URL {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (host) return new URL(`https://${host}`);
  return new URL(PRODUCTION_ORIGIN);
}
