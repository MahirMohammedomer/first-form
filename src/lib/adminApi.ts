import { supabase } from "./supabase";
import type { Faq, Inquiry, Package, Project, Review, SiteConfig, SiteImage } from "./cms";

/** Every write in the dashboard goes through here, so errors surface in one shape. */
function db() {
  if (!supabase) throw new Error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.");
  return supabase;
}

async function run(promise: PromiseLike<{ error: { message: string } | null }>): Promise<void> {
  const { error } = await promise;
  if (error) throw new Error(niceMessage(error.message));
}

/**
 * A dashboard write has to prove it landed.
 *
 * Supabase does not treat "this update matched no row" as an error: it answers
 * with `error: null` and an empty array. A session that has quietly expired, or
 * a row that a policy filtered away, therefore looks exactly like a successful
 * save — the owner edits the text, nothing changes, and nothing says why. Every
 * write below asks for the affected rows back and complains if it got none.
 */
type WriteResult<T> = { data: T[] | null; error: { message: string } | null };

function niceMessage(message: string): string {
  if (/jwt|token|session|unauthor|row-level|invalid claim/i.test(message)) {
    return "Your dashboard session has expired, so nothing was saved. Sign out, sign in again, and retry.";
  }
  return message;
}

async function write<T>(query: PromiseLike<WriteResult<T>>, what: string): Promise<void> {
  const { data, error } = await query;
  if (error) throw new Error(niceMessage(error.message));
  if (!data || data.length === 0) {
    throw new Error(
      `${what} was not saved — the database accepted the request but changed no row. Sign out and sign in again; if it still happens, the row is missing or your account is no longer an admin.`,
    );
  }
}

/* ------------------------------------------------------------------- copy */

export async function saveDoc(lang: "en" | "am", doc: unknown): Promise<void> {
  await write(db().from("site_docs").update({ doc }).eq("lang", lang).select("lang"), "The text");
}

export async function resetDoc(lang: "en" | "am"): Promise<void> {
  await write(db().from("site_docs").update({ doc: {} }).eq("lang", lang).select("lang"), "The reset");
}

export async function saveConfig(config: SiteConfig): Promise<void> {
  await write(db().from("site_config").update({ config }).eq("id", 1).select("id"), "The settings");
}

export async function saveDocForBothLanguages(docs: { en: unknown; am: unknown }): Promise<void> {
  await write(db().from("site_docs").update({ doc: docs.en }).eq("lang", "en").select("lang"), "The English text");
  await write(db().from("site_docs").update({ doc: docs.am }).eq("lang", "am").select("lang"), "The Amharic text");
}

/* ----------------------------------------------------------------- images */

export async function saveImage(row: Pick<SiteImage, "key"> & Partial<SiteImage>): Promise<void> {
  await write(db().from("site_images").upsert(row, { onConflict: "key" }).select("key"), "The image");
}

const EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/svg+xml": "svg",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_VIDEO_BYTES = 15 * 1024 * 1024;

/** True when a file (or a URL) points at a video rather than a still. */
export function isVideoFile(file: File | string): boolean {
  if (typeof file === "string") return /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(file);
  return file.type.startsWith("video/");
}

/** Upload a file to the public `site-images` bucket and return its public URL. */
export async function uploadImage(file: File, prefix: string): Promise<string> {
  const client = db();
  const video = isVideoFile(file);
  const limit = video ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
  if (file.size > limit) {
    throw new Error(
      video
        ? "That video is larger than 15 MB. Trim it or compress it first."
        : "That file is larger than 5 MB. Please compress it first.",
    );
  }
  const ext = EXT[file.type] ?? file.name.split(".").pop()?.toLowerCase() ?? "png";
  const safePrefix = prefix.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const path = `${safePrefix}-${Date.now()}.${ext}`;

  const { error } = await client.storage.from("site-images").upload(path, file, {
    cacheControl: "3600",
    upsert: true,
    contentType: file.type,
  });
  if (error) throw new Error(error.message);

  const { data } = client.storage.from("site-images").getPublicUrl(path);
  return data.publicUrl;
}

/* ---------------------------------------------------------------- records */

export async function saveProject(row: Project): Promise<void> {
  await write(db().from("projects").upsert(row, { onConflict: "id" }).select("id"), "The project");
}

export async function deleteProject(id: string): Promise<void> {
  await run(db().from("projects").delete().eq("id", id));
}

export async function savePackage(row: Package): Promise<void> {
  await write(db().from("packages").upsert(row, { onConflict: "id" }).select("id"), "The package");
}

export async function deletePackage(id: string): Promise<void> {
  await run(db().from("packages").delete().eq("id", id));
}

export async function saveFaq(row: Faq): Promise<void> {
  await write(db().from("faqs").upsert(row, { onConflict: "id" }).select("id"), "The question");
}

export async function deleteFaq(id: string): Promise<void> {
  await run(db().from("faqs").delete().eq("id", id));
}

/* ------------------------------------------------------------ submissions */

export async function updateInquiry(id: string, patch: Partial<Inquiry>): Promise<void> {
  await write(db().from("inquiries").update(patch).eq("id", id).select("id"), "The inquiry");
}

export async function deleteInquiry(id: string): Promise<void> {
  await run(db().from("inquiries").delete().eq("id", id));
}

export async function updateReview(id: string, patch: Partial<Review>): Promise<void> {
  await write(db().from("reviews").update(patch).eq("id", id).select("id"), "The review");
}

export async function deleteReview(id: string): Promise<void> {
  await run(db().from("reviews").delete().eq("id", id));
}

export async function setReviewStatus(id: string, status: Review["status"]): Promise<void> {
  await updateReview(id, {
    status,
    approved_at: status === "approved" ? new Date().toISOString() : null,
  });
}

/* ------------------------------------------------------------------- read */

export async function fetchInquiries(): Promise<Inquiry[]> {
  const { data, error } = await db()
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw new Error(error.message);
  return (data ?? []) as Inquiry[];
}

export async function fetchReviews(): Promise<Review[]> {
  const { data, error } = await db()
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw new Error(error.message);
  return (data ?? []) as Review[];
}

/* ----------------------------------------------------------------- activity */

export interface CmsActivity {
  id: number;
  at: string;
  tbl: string;
  row_key: string | null;
  op: string;
  actor: string | null;
  role_name: string | null;
}

/**
 * The last few writes to the content tables, straight from the audit trigger.
 * A row with the owner's own `actor` means the dashboard saved it; a row with
 * `actor: null` came from a key or a script, which is worth knowing.
 */
export async function fetchActivity(limit = 12): Promise<CmsActivity[]> {
  const { data, error } = await db()
    .from("cms_audit")
    .select("id,at,tbl,row_key,op,actor,role_name")
    .order("at", { ascending: false })
    .limit(limit);
  // An older project may not have the repair migration yet: no log, no drama.
  if (error) return [];
  return (data ?? []) as CmsActivity[];
}
