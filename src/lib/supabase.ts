import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { supabaseConfigured, supabaseUrl } from "./env";

export { functionsUrl, supabaseConfigured, supabaseUrl } from "./env";

const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

/**
 * The client itself. Imported statically only by the dashboard; the public site
 * reaches it through `db()` in `src/lib/db.ts`, which loads it on demand.
 */
export const supabase: SupabaseClient | null = supabaseConfigured
  ? createClient(supabaseUrl, rawKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
