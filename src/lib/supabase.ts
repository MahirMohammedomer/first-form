import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

/**
 * The site must render even when no backend is configured: every section falls
 * back to the bundled copy in `src/i18n.ts`, so a missing .env.local gives you
 * the marketing page, just without the CMS, the form and the reviews.
 */
export const supabaseConfigured = Boolean(rawUrl && rawKey && /^https?:\/\//.test(rawUrl));

export const supabaseUrl = rawUrl ?? "";

export const supabase: SupabaseClient | null = supabaseConfigured
  ? createClient(rawUrl!, rawKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

/** Public URL of an edge function, e.g. `studio-submit`. */
export function functionsUrl(slug: string): string {
  const explicit = slug === "studio-submit" ? (import.meta.env.VITE_STUDIO_SUBMIT_URL as string | undefined) : undefined;
  if (explicit) return explicit;
  return `${supabaseUrl.replace(/\/$/, "")}/functions/v1/${slug}`;
}
