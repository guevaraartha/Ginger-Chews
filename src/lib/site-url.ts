/**
 * Canonical public URL of the site, without a trailing slash.
 * Priority: NEXT_PUBLIC_SITE_URL → Vercel production URL (set automatically on Vercel) → localhost.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || "http://localhost:3000"
).replace(/\/$/, "");
