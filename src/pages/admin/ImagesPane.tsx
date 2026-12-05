import { useEffect, useMemo, useState } from "react";
import { useCMS } from "../../context/CMSContext";
import { FEATURE_SLOTS, IMAGE_HINTS, PAGE_SLOTS, type SiteImage } from "../../lib/cms";
import { isVideoFile, uploadImage } from "../../lib/adminApi";
import { supabase } from "../../lib/supabase";
import { cn } from "../../utils/cn";
import { useDrafts } from "./DraftsProvider";
import { Banner, Btn, Card, DraftChip, Empty, Field, ImagePicker, inputCls } from "./ui";

const SLOTS: Array<{ key: string; title: string; description: string }> = [
  { key: "hero", title: "Hero image", description: "The big device mockup under the headline on the home page." },
  { key: "footer", title: "Footer artwork", description: "The soft watercolour band at the bottom of every page." },
  { key: "logo", title: "Logo", description: "Leave empty to use the built-in Firstform wordmark." },
  { key: "favicon", title: "Browser icon", description: "The small icon in the browser tab." },
];


/**
 * A group of slots. Each one shows the built-in code drawing until the owner
 * uploads an image or a short video (MP4 / WebM / MOV), which then takes over
 * on the public site.
 */
function MediaSlots({
  images,
  slots,
  title,
  description,
}: {
  images: Record<string, SiteImage>;
  slots: ReadonlyArray<{ key: string; title: string }>;
  title: string;
  description: string;
}) {
  const { drafts, stage } = useDrafts();
  const [urls, setUrls] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState<{ key: string; text: string; bad?: boolean } | null>(null);

  // A staged draft wins over the live row: what you see is what publish would put live.
  const staged = useMemo(
    () => Object.fromEntries(drafts.filter((row) => row.entity === "image").map((row) => [row.recordKey, row.payload as SiteImage])),
    [drafts],
  );
  const shown = (key: string) => urls[key] ?? staged[key]?.url ?? images[key]?.url ?? "";

  async function commit(key: string, url: string) {
    setBusy(key);
    setNote(null);
    try {
      const existing = staged[key] ?? images[key as keyof typeof images];
      await stage("image", key, {
        key,
        url,
        alt_en: existing?.alt_en ?? "",
        alt_am: existing?.alt_am ?? "",
        kind: isVideoFile(url) ? "video" : "image",
      });
      setUrls((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
      setNote({ key, text: url ? "Staged as a draft — publish to put it on the site." : "Cleared in the draft — publish to restore the built-in design." });
    } catch (err) {
      setNote({ key, text: err instanceof Error ? err.message : "Could not save", bad: true });
    } finally {
      setBusy(null);
    }
  }

  async function upload(key: string, file: File) {
    setBusy(key);
    setNote(null);
    try {
      const url = await uploadImage(file, key);
      await commit(key, url);
    } catch (err) {
      setNote({ key, text: err instanceof Error ? err.message : "Upload failed", bad: true });
      setBusy(null);
    }
  }

  return (
    <Card title={title} description={description}>
      <ul className="grid gap-3 sm:grid-cols-2">
        {slots.map((slot) => {
          const url = shown(slot.key);
          const video = isVideoFile(url);
          const working = busy === slot.key;
          return (
            <li key={slot.key} className="rounded-2xl border border-ink-200 p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-ink-900">{slot.title}</p>
                  <p className="mt-0.5 font-mono text-[10.5px] text-ink-300">{slot.key}</p>
                </div>
                <span className="flex shrink-0 items-center gap-1.5">
                  {staged[slot.key] ? <DraftChip /> : null}
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
                      url ? "bg-emerald-50 text-emerald-700" : "bg-ink-100 text-ink-500",
                    )}
                  >
                    {url ? (video ? "Video" : "Image") : "Built-in"}
                  </span>
                </span>
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border border-ink-200 bg-[#eef1e7]">
                {url ? (
                  video ? (
                    <video src={url} className="h-24 w-full object-cover" muted loop playsInline autoPlay />
                  ) : (
                    <img src={url} alt="" className="h-24 w-full object-cover" />
                  )
                ) : (
                  <div className="grid h-24 place-items-center text-[11px] font-medium text-ink-400">Code drawing</div>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <label className="inline-flex h-8 cursor-pointer items-center rounded-full bg-ink-950 px-3 text-[12px] font-medium text-white hover:bg-ink-800">
                  {working ? "Working…" : "Upload"}
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="sr-only"
                    disabled={working}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.currentTarget.value = "";
                      if (file) void upload(slot.key, file);
                    }}
                  />
                </label>
                {url && (
                  <Btn variant="secondary" size="sm" onClick={() => void commit(slot.key, "")} disabled={working}>
                    Reset
                  </Btn>
                )}
              </div>

              <input
                className={cn(inputCls, "mt-2 h-8 text-[12px]")}
                placeholder="…or paste an image / video URL"
                value={url}
                onChange={(e) => setUrls((current) => ({ ...current, [slot.key]: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void commit(slot.key, (e.target as HTMLInputElement).value.trim());
                }}
              />

              {note?.key === slot.key && (
                <p className={cn("mt-1.5 text-[11.5px]", note.bad ? "text-rose-700" : "text-emerald-700")}>{note.text}</p>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

export function ImagesPane() {
  const { images } = useCMS();
  const { drafts: stagedRows, stage } = useDrafts();
  const [edits, setEdits] = useState<Record<string, SiteImage>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState<{ key: string; tone: "error" | "success"; text: string } | null>(null);
  const [library, setLibrary] = useState<Array<{ name: string; url: string }>>([]);
  const [copied, setCopied] = useState<string | null>(null);

  const staged = useMemo(
    () => Object.fromEntries(stagedRows.filter((row) => row.entity === "image").map((row) => [row.recordKey, row.payload as SiteImage])),
    [stagedRows],
  );

  /** What publish would put live for this slot: the stored draft, else the live row. */
  const source = (key: string): SiteImage => staged[key] ?? images[key] ?? { key, url: "", alt_en: "", alt_am: "" };

  /** What the form shows: the owner's typing if any, otherwise the stored value. */
  const view = (key: string): SiteImage => edits[key] ?? source(key);

  useEffect(() => {
    let alive = true;
    const client = supabase;
    if (!client) return;
    client.storage
      .from("site-images")
      .list("", { limit: 60, sortBy: { column: "created_at", order: "desc" } })
      .then(({ data }) => {
        if (!alive || !data) return;
        setLibrary(
          data
            .filter((file) => file.name)
            .map((file) => ({
              name: file.name,
              url: client.storage.from("site-images").getPublicUrl(file.name).data.publicUrl,
            })),
        );
      });
    return () => {
      alive = false;
    };
  }, [images]);

  const isDirty = (key: string): boolean => {
    const edit = edits[key];
    if (!edit) return false;
    const stored = source(key);
    return (edit.url ?? "") !== (stored.url ?? "") || (edit.alt_en ?? "") !== (stored.alt_en ?? "") || (edit.alt_am ?? "") !== (stored.alt_am ?? "");
  };

  async function save(key: string) {
    const edit = edits[key];
    if (!edit) return;
    setSaving(key);
    setMessage(null);
    try {
      await stage("image", key, { ...edit, key, kind: edit.kind ?? (isVideoFile(edit.url ?? "") ? "video" : "image") });
      // The slot now derives from the staged row, so drop the local override.
      setEdits((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
      setMessage({ key, tone: "success", text: "Staged. Publish to put it on the site." });
    } catch (err) {
      setMessage({ key, tone: "error", text: err instanceof Error ? err.message : "Could not save the draft" });
    } finally {
      setSaving(null);
    }
  }

  function patch(key: string, changes: Partial<SiteImage>) {
    setEdits((current) => ({
      ...current,
      [key]: { ...view(key), key, ...changes },
    }));
    setMessage(null);
  }

  return (
    <div className="space-y-4">
      <Card
        title="Images"
        description="Upload a replacement or paste a link. PNG, JPG, WebP, AVIF and SVG up to 5 MB. Saving a slot stages it as a draft — publish from the sidebar when you are happy."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {SLOTS.map((slot) => {
            const draft = view(slot.key);
            const stagedHere = Boolean(staged[slot.key]);
            const dirty = isDirty(slot.key);
            return (
              <div key={slot.key} className={cn("rounded-2xl border p-4", dirty ? "border-amber-300 bg-amber-50/30" : "border-ink-200")}>
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[14.5px] font-semibold text-ink-950">{slot.title}</h3>
                    <p className="mt-0.5 text-[12px] leading-snug text-ink-500">{slot.description}</p>
                  </div>
                  <span className="flex items-center gap-1.5">
                    {stagedHere ? <DraftChip /> : null}
                    <span className="font-mono text-[10.5px] text-ink-300">{slot.key}</span>
                  </span>
                </div>

                <ImagePicker
                  value={draft?.url ?? ""}
                  onChange={(url) => patch(slot.key, { url })}
                  prefix={`slot-${slot.key}`}
                  hint={IMAGE_HINTS[slot.key]}
                />

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Field label="Alt text · English" hint="Describes the picture for screen readers.">
                    <input className={inputCls} value={draft?.alt_en ?? ""} onChange={(e) => patch(slot.key, { alt_en: e.target.value })} />
                  </Field>
                  <Field label="Alt text · አማርኛ">
                    <input className={inputCls} value={draft?.alt_am ?? ""} onChange={(e) => patch(slot.key, { alt_am: e.target.value })} />
                  </Field>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-[12px]">
                    {message?.key === slot.key ? (
                      <span className={message.tone === "error" ? "text-rose-700" : "text-emerald-700"}>{message.text}</span>
                    ) : dirty ? (
                      <span className="text-amber-700">Unsaved changes</span>
                    ) : null}
                  </span>
                  <Btn size="sm" onClick={() => void save(slot.key)} disabled={!dirty || saving === slot.key}>
                    {saving === slot.key ? "Saving…" : "Save draft"}
                  </Btn>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <MediaSlots
        images={images}
        slots={FEATURE_SLOTS}
        title="Feature cards"
        description="Each card starts as a design drawn in code. Upload an image or a short looping video (MP4, WebM, MOV · up to 15 MB) to replace it — the built-in design comes back when you clear the slot. Uploads are staged as drafts until you publish."
      />

      <MediaSlots
        images={images}
        slots={PAGE_SLOTS}
        title="Page heroes"
        description="The picture at the top of each service page, and of the Rolldesk case study. These start as a screen drawn in code for that page. Upload a real photo — your own school, your own shop, a client's site — and it replaces the drawing; clear the slot to bring the drawing back."
      />

      <Card
        title="Uploaded files"
        description="Everything you have uploaded lives in the public site-images folder. Copy a link to reuse it anywhere (project screenshots, for example)."
      >
        {library.length === 0 ? (
          <Empty>No uploads yet. Images you upload above will be listed here.</Empty>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2">
            {library.map((file) => (
              <li key={file.name} className="flex items-center gap-3 rounded-xl border border-ink-200 p-2">
                <img src={file.url} alt="" className="h-12 w-16 shrink-0 rounded-lg border border-ink-100 object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-medium text-ink-800">{file.name}</p>
                  <p className="truncate text-[11px] text-ink-400">{file.url}</p>
                </div>
                <Btn
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    void navigator.clipboard.writeText(file.url);
                    setCopied(file.name);
                    window.setTimeout(() => setCopied(null), 1500);
                  }}
                >
                  {copied === file.name ? "Copied" : "Copy link"}
                </Btn>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4">
          <Banner tone="info">
            Tip: project screenshots are set on each project row in the Projects tab. When a project has no screenshot, the site captures a
            live preview of its URL automatically.
          </Banner>
        </div>
      </Card>
    </div>
  );
}
