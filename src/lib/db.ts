import type { SupabaseClient } from "@supabase/supabase-js";
import { supabaseConfigured } from "./env";

let pending: Promise<SupabaseClient | null> | null = null;

/**
 * The Supabase client, fetched on demand.
 *
 * Nothing on the public page needs it before the first paint, so it arrives in
 * its own chunk instead of blocking the visitor's download.
 */
export function db(): Promise<SupabaseClient | null> {
  if (!supabaseConfigured) return Promise.resolve(null);
  pending ??= import("./supabase").then((m) => m.supabase);
  return pending;
}
