import { saveConfig, saveDoc, saveImage } from "./adminApi";
import type { SiteConfig, SiteImage } from "./cms";
import { supabase } from "./supabase";

/**
 * Drafts are the staging area between the dashboard and the live website.
 *
 * A draft is a row in `cms_drafts` (see supabase/migrations) holding the exact
 * payload that would be written on publish. Nothing on the public site reads
 * that table, so a half-finished page can sit in it for as long as the owner
 * likes; "Publish" copies it across to site_docs / site_images / site_config.
 */

export type DraftEntity = "copy" | "image" | "config";

export interface Draft {
  id: string;
  entity: DraftEntity;
  recordKey: string;
  payload: unknown;
  updatedAt: string;
}

/** One stable id per staged thing: `copy:en`, `image:hero`, `config:1`. */
export function draftId(entity: DraftEntity, key: string): string {
  return `${entity}:${key}`;
}

/** Human label for the publish confirmation and the draft list. */
export function draftLabel(draft: Draft): string {
  if (draft.entity === "copy") return draft.recordKey === "am" ? "Amharic text" : "English text";
  if (draft.entity === "config") return "Contact & settings";
  return `Image · ${draft.recordKey.replace(/^feature-/, "feature card ")}`;
}

/** "just now" / "4 min ago" / "2 days ago" — enough for a timestamp chip. */
export function relativeTime(iso: string, now = Date.now()): string {
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return "";
  const seconds = Math.max(0, Math.round((now - then) / 1000));
  if (seconds < 45) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(iso).toLocaleDateString();
}

export function findDraft<T>(drafts: Draft[], entity: DraftEntity, key: string): T | null {
  const row = drafts.find((draft) => draft.entity === entity && draft.recordKey === key);
  return row ? (row.payload as T) : null;
}

function db() {
  if (!supabase) throw new Error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.");
  return supabase;
}

/* ------------------------------------------------------------------ store */

export async function fetchDrafts(): Promise<Draft[]> {
  const { data, error } = await db().from("cms_drafts").select("*").order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => ({
    id: String(row.id),
    entity: row.entity as DraftEntity,
    recordKey: String(row.record_key),
    payload: row.payload,
    updatedAt: String(row.updated_at ?? ""),
  }));
}

export async function saveDraft(entity: DraftEntity, key: string, payload: unknown): Promise<Draft> {
  const id = draftId(entity, key);
  const updatedAt = new Date().toISOString();
  const { error } = await db()
    .from("cms_drafts")
    .upsert({ id, entity, record_key: key, payload, updated_at: updatedAt }, { onConflict: "id" });
  if (error) throw new Error(error.message);
  return { id, entity, recordKey: key, payload, updatedAt };
}

export async function deleteDraft(id: string): Promise<void> {
  const { error } = await db().from("cms_drafts").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

/* ---------------------------------------------------------------- publish */

/** Copy one draft into the live tables the website reads. */
export async function publishDraft(draft: Draft): Promise<void> {
  if (draft.entity === "copy") {
    const lang = draft.recordKey === "am" ? "am" : "en";
    await saveDoc(lang, draft.payload);
    return;
  }
  if (draft.entity === "image") {
    const row = (draft.payload ?? {}) as Partial<SiteImage>;
    await saveImage({
      key: draft.recordKey,
      url: row.url ?? "",
      alt_en: row.alt_en ?? "",
      alt_am: row.alt_am ?? "",
      kind: row.kind,
    });
    return;
  }
  await saveConfig(draft.payload as SiteConfig);
}

/**
 * Publish every draft and clear each row as soon as it is live. A failure stops
 * the run: whatever was already published stays published, the rest stays in
 * draft, and the error bubbles up to the dashboard.
 */
export async function publishAllDrafts(drafts: Draft[]): Promise<number> {
  let published = 0;
  for (const draft of drafts) {
    await publishDraft(draft);
    await deleteDraft(draft.id);
    published += 1;
  }
  return published;
}
