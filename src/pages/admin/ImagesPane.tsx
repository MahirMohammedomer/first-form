import { useEffect, useMemo, useState } from "react";
import { useCMS } from "../../context/CMSContext";
import { IMAGE_HINTS, type SiteImage } from "../../lib/cms";
import { saveImage } from "../../lib/adminApi";
import { supabase } from "../../lib/supabase";
import { cn } from "../../utils/cn";
import { Banner, Btn, Card, Empty, Field, ImagePicker, inputCls } from "./ui";

const SLOTS: Array<{ key: string; title: string; description: string }> = [
  { key: "hero", title: "Hero image", description: "The big device mockup under the headline on the home page." },
  { key: "footer", title: "Footer artwork", description: "The soft watercolour band at the bottom of every page." },
  { key: "logo", title: "Logo", description: "Leave empty to use the built-in Firstform wordmark." },
  { key: "favicon", title: "Browser icon", description: "The small icon in the browser tab." },
];

export function ImagesPane() {
  const { images, refresh } = useCMS();
  const [drafts, setDrafts] = useState<Record<string, SiteImage>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState<{ key: string; tone: "error" | "success"; text: string } | null>(null);
  const [library, setLibrary] = useState<Array<{ name: string; url: string }>>([]);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    setDrafts((current) => {
      const next = { ...current };
      for (const slot of SLOTS) {
        if (!next[slot.key]) next[slot.key] = { ...(images[slot.key] ?? { key: slot.key, url: "", alt_en: "", alt_am: "" }) };
      }
      return next;
    });
  }, [images]);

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

  const dirtyKeys = useMemo(
    () =>
      SLOTS.filter((slot) => {
        const draft = drafts[slot.key];
        const live = images[slot.key];
        if (!draft) return false;
        return (
          (draft.url ?? "") !== (live?.url ?? "") ||
          (draft.alt_en ?? "") !== (live?.alt_en ?? "") ||
          (draft.alt_am ?? "") !== (live?.alt_am ?? "")
        );
      }).map((slot) => slot.key),
    [drafts, images],
  );

  async function save(key: string) {
    const draft = drafts[key];
    if (!draft) return;
    setSaving(key);
    setMessage(null);
    try {
      await saveImage({ key, url: draft.url ?? "", alt_en: draft.alt_en ?? "", alt_am: draft.alt_am ?? "" });
      await refresh();
      setMessage({ key, tone: "success", text: "Saved. The site shows the new image." });
    } catch (err) {
      setMessage({ key, tone: "error", text: err instanceof Error ? err.message : "Could not save" });
    } finally {
      setSaving(null);
    }
  }

  function patch(key: string, changes: Partial<SiteImage>) {
    setDrafts((current) => ({
      ...current,
      [key]: { ...(current[key] ?? { key, url: "", alt_en: "", alt_am: "" }), ...changes },
    }));
    setMessage(null);
  }

  return (
    <div className="space-y-4">
      <Card
        title="Images"
        description="Upload a replacement or paste a link. PNG, JPG, WebP, AVIF and SVG up to 5 MB. Changes apply as soon as you save the slot."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {SLOTS.map((slot) => {
            const draft = drafts[slot.key];
            const dirty = dirtyKeys.includes(slot.key);
            return (
              <div key={slot.key} className={cn("rounded-2xl border p-4", dirty ? "border-amber-300 bg-amber-50/30" : "border-ink-150")}>
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[14.5px] font-semibold text-ink-950">{slot.title}</h3>
                    <p className="mt-0.5 text-[12px] leading-snug text-ink-500">{slot.description}</p>
                  </div>
                  <span className="font-mono text-[10.5px] text-ink-300">{slot.key}</span>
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
                    {saving === slot.key ? "Saving…" : "Save image"}
                  </Btn>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card
        title="Uploaded files"
        description="Everything you have uploaded lives in the public site-images folder. Copy a link to reuse it anywhere (project screenshots, for example)."
      >
        {library.length === 0 ? (
          <Empty>No uploads yet. Images you upload above will be listed here.</Empty>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2">
            {library.map((file) => (
              <li key={file.name} className="flex items-center gap-3 rounded-xl border border-ink-150 p-2">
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
