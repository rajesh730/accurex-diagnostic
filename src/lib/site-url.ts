type Env = Record<string, string | undefined>;

/**
 * The public address, used for canonical links, share images, sitemap and structured data.
 * SITE_URL wins. Without it, Vercel's own production domain is used. Server only.
 */
export function resolveSiteUrl(env: Env): string {
  const value = env.SITE_URL?.trim() || env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || "http://localhost:3000";
  return new URL(/^https?:\/\//.test(value) ? value : `https://${value}`).origin;
}

export const siteUrl = resolveSiteUrl(process.env);
