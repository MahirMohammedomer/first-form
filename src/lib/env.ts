/**
 * Backend configuration, with no client library attached.
 *
 * Anything that only needs the URL or a "is the CMS configured?" answer goes
 * through this module, so the Supabase client (and its ~100 kB) never lands in
 * the bundle a visitor downloads for the marketing page.
 */
const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

/**
 * The site must render even when no backend is configured: every section falls
 * back to the bundled copy in `src/i18n.ts`, so a missing .env.local gives you
 * the marketing page, just without the CMS, the form and the reviews.
 */
export const supabaseConfigured = Boolean(rawUrl && rawKey && /^https?:\/\//.test(rawUrl));

export const supabaseUrl = rawUrl ?? "";

/** Public URL of an edge function, e.g. `studio-submit`. */
export function functionsUrl(slug: string): string {
  const explicit = slug === "studio-submit" ? (import.meta.env.VITE_STUDIO_SUBMIT_URL as string | undefined) : undefined;
  if (explicit) return explicit;
  return `${supabaseUrl.replace(/\/$/, "")}/functions/v1/${slug}`;
}
