import { useEffect, useMemo, useState } from "react";
import { useCMS } from "../../context/CMSContext";
import { useAuth } from "../../context/AuthContext";
import { SECTION_KEYS, type SectionKey, type SiteConfig } from "../../lib/cms";
import { resetDoc, saveConfig } from "../../lib/adminApi";
import { cn } from "../../utils/cn";
import { Banner, Btn, Card, Field, Toggle, inputCls } from "./ui";

const SECTION_LABELS: Record<SectionKey, string> = {
  showcase: "Our work (project carousel)",
  features: "What you get (features)",
  process: "How it works",
  trust: "Trust / proof",
  reviews: "Reviews",
  pricing: "Pricing",
  compare: "Compare table",
  why: "Why a website",
  faq: "FAQ",
  prototype: "Prototype request form",
  cta: "Closing call to action",
};

export function SettingsPane({ onRefresh }: { onRefresh: () => void }) {
  const { config, live, error, refresh } = useCMS();
  const { user } = useAuth();
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ tone: "error" | "success"; text: string } | null>(null);

  useEffect(() => {
    setDraft(config);
  }, [config]);

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(config), [draft, config]);

  function patch(changes: Partial<SiteConfig>) {
    setDraft((current) => ({ ...current, ...changes }));
    setMessage(null);
  }

  async function save() {
    setSaving(true);
    setMessage(null);
    try {
      await saveConfig(draft);
      await refresh();
      onRefresh();
      setMessage({ tone: "success", text: "Settings saved." });
    } catch (err) {
      setMessage({ tone: "error", text: err instanceof Error ? err.message : "Could not save" });
    } finally {
      setSaving(false);
    }
  }

  async function resetAllText() {
    if (!window.confirm("Reset the English AND Amharic text back to the original copy? Project, plan and FAQ content is not affected.")) return;
    setSaving(true);
    try {
      await resetDoc("en");
      await resetDoc("am");
      await refresh();
      setMessage({ tone: "success", text: "Both languages are back to the original copy." });
    } catch (err) {
      setMessage({ tone: "error", text: err instanceof Error ? err.message : "Could not reset" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <Card title="Contact details" description="Every WhatsApp, Telegram and phone button on the site reads these values.">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Phone as shown" hint="e.g. 0953 850 002">
            <input
              className={inputCls}
              value={draft.contact.phoneDisplay}
              onChange={(e) => patch({ contact: { ...draft.contact, phoneDisplay: e.target.value } })}
            />
          </Field>
          <Field label="Phone for dialling" hint="International format, e.g. +251953850002">
            <input
              className={inputCls}
              value={draft.contact.phoneIntl}
              onChange={(e) => patch({ contact: { ...draft.contact, phoneIntl: e.target.value } })}
            />
          </Field>
          <Field label="WhatsApp link" hint="https://wa.me/2519…">
            <input
              className={inputCls}
              value={draft.contact.whatsapp}
              onChange={(e) => patch({ contact: { ...draft.contact, whatsapp: e.target.value } })}
            />
          </Field>
          <Field label="Telegram link" hint="https://t.me/username">
            <input
              className={inputCls}
              value={draft.contact.telegram}
              onChange={(e) => patch({ contact: { ...draft.contact, telegram: e.target.value } })}
            />
          </Field>
          <Field label="Telegram handle as shown">
            <input
              className={inputCls}
              value={draft.contact.telegramHandle}
              onChange={(e) => patch({ contact: { ...draft.contact, telegramHandle: e.target.value } })}
            />
          </Field>
        </div>
      </Card>

      <Card title="Sections" description="Switch a section off to hide it from the website without deleting anything.">
        <div className="grid gap-3 sm:grid-cols-2">
          {SECTION_KEYS.map((key) => (
            <div key={key} className="flex items-center justify-between gap-3 rounded-xl border border-ink-200 px-3 py-2.5">
              <span className="text-[13px] text-ink-700">{SECTION_LABELS[key]}</span>
              <Toggle
                checked={draft.sections?.[key] !== false}
                onChange={(value) => patch({ sections: { ...draft.sections, [key]: value } })}
                label={draft.sections?.[key] !== false ? "on" : "off"}
              />
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-ink-200 px-3 py-2.5">
            <div>
              <p className="text-[13px] font-medium text-ink-800">Holiday discount</p>
              <p className="text-[11.5px] text-ink-500">Automatic 20% off on Ramadan day 1, Eid al-Fitr and Eid al-Adha.</p>
            </div>
            <Toggle checked={draft.offer.enabled} onChange={(value) => patch({ offer: { enabled: value } })} label={draft.offer.enabled ? "on" : "off"} />
          </div>
          <div className="flex items-center justify-between gap-3 rounded-xl border border-ink-200 px-3 py-2.5">
            <div>
              <p className="text-[13px] font-medium text-ink-800">Reviews section</p>
              <p className="text-[11.5px] text-ink-500">Show published reviews and the “write a review” form.</p>
            </div>
            <Toggle
              checked={draft.reviews.enabled}
              onChange={(value) => patch({ reviews: { enabled: value } })}
              label={draft.reviews.enabled ? "on" : "off"}
            />
          </div>
        </div>
      </Card>

      <Card title="Search engines" description="Used for the page title and description that Google shows.">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Canonical site address" hint="The public address of this site.">
            <input className={inputCls} value={draft.seo.canonical} onChange={(e) => patch({ seo: { ...draft.seo, canonical: e.target.value } })} />
          </Field>
          <Field label="Social sharing image" hint="Used when the site is shared on WhatsApp or Facebook.">
            <input className={inputCls} value={draft.seo.ogImage} onChange={(e) => patch({ seo: { ...draft.seo, ogImage: e.target.value } })} />
          </Field>
        </div>
      </Card>

      <Card title="Connection" description="Where the content on the site comes from.">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium",
              live ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800",
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", live ? "bg-emerald-500" : "bg-amber-500")} />
            {live ? "Connected to Supabase" : "Showing the built-in copy"}
          </span>
          <span className="text-[12px] text-ink-500">Signed in as {user?.email}</span>
        </div>
        {error && (
          <div className="mt-3">
            <Banner tone="error">{error}</Banner>
          </div>
        )}
      </Card>

      <Card title="Reset" description="Put the copy back the way it was designed. Use this if an edit goes wrong.">
        <Btn variant="danger" onClick={() => void resetAllText()} disabled={saving}>
          Reset all text in both languages
        </Btn>
      </Card>

      <div className="sticky bottom-0 z-10 flex flex-wrap items-center gap-3 rounded-2xl border border-ink-900/8 bg-white/95 px-4 py-3 backdrop-blur">
        <span className={cn("text-[12.5px] font-medium", dirty ? "text-amber-700" : "text-ink-400")}>
          {saving ? "Saving…" : dirty ? "Unsaved changes" : "All changes saved"}
        </span>
        {message && (
          <span className={cn("text-[12.5px]", message.tone === "error" ? "text-rose-700" : "text-emerald-700")}>{message.text}</span>
        )}
        <Btn className="ml-auto" onClick={() => void save()} disabled={saving || !dirty}>
          Save settings
        </Btn>
      </div>
    </div>
  );
}
