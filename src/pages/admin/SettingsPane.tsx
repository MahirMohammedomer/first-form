import { useEffect, useMemo, useState } from "react";
import { useCMS } from "../../context/CMSContext";
import { useAuth } from "../../context/AuthContext";
import { SECTION_KEYS, type SectionKey, type SiteConfig } from "../../lib/cms";
import { cn } from "../../utils/cn";
import { ActivityCard } from "./ActivityCard";
import { useDrafts } from "./DraftsProvider";
import { ActionBar, Banner, Btn, Card, DraftChip, Field, Toggle, inputCls } from "./ui";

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

export function SettingsPane() {
  const { config, live, error } = useCMS();
  const { user } = useAuth();
  const { stage, discard, draftFor } = useDrafts();
  const staged = draftFor<SiteConfig>("config", "1");
  const [draft, setDraft] = useState<SiteConfig>(staged ?? config);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ tone: "error" | "success"; text: string } | null>(null);

  // Follow the stored draft (or the live config) unless that is exactly what is
  // already on screen, so typing is never lost by a background refresh.
  useEffect(() => {
    const next = staged ?? config;
    setDraft((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next));
  }, [config, staged]);

  const baseline = staged ?? config;
  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(baseline), [draft, baseline]);

  function patch(changes: Partial<SiteConfig>) {
    setDraft((current) => ({ ...current, ...changes }));
    setMessage(null);
  }

  async function save() {
    setSaving(true);
    setMessage(null);
    try {
      await stage("config", "1", draft);
      setMessage({ tone: "success", text: "Saved as a draft. Publish to change the live site." });
    } catch (err) {
      setMessage({ tone: "error", text: err instanceof Error ? err.message : "Could not save the draft" });
    } finally {
      setSaving(false);
    }
  }

  async function discardDraft() {
    if (!window.confirm("Throw away the saved settings draft? The live site keeps its current values.")) return;
    setSaving(true);
    try {
      if (staged) await discard("config", "1");
      setDraft(config);
      setMessage({ tone: "success", text: "Draft thrown away. These are the live values again." });
    } catch (err) {
      setMessage({ tone: "error", text: err instanceof Error ? err.message : "Could not discard the draft" });
    } finally {
      setSaving(false);
    }
  }

  async function resetAllText() {
    if (!window.confirm("Stage the original English AND Amharic copy again? Publish to put it on the site. Project, plan and FAQ content is not affected.")) return;
    setSaving(true);
    try {
      await stage("copy", "en", {});
      await stage("copy", "am", {});
      setMessage({ tone: "success", text: "Original copy staged for both languages. Publish to restore it." });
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
          {staged ? <DraftChip>Draft saved</DraftChip> : null}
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

      <ActivityCard />

      {message && <Banner tone={message.tone === "error" ? "error" : "success"}>{message.text}</Banner>}

      <ActionBar
        status={
          <span className={cn(dirty ? "text-amber-700" : "text-ink-500")}>
            {saving ? "Saving…" : dirty ? "Unsaved edits" : staged ? "Draft saved · not live" : "Live settings"}
          </span>
        }
        detail={dirty ? "Save the draft to keep these changes." : staged ? "Publish from the sidebar when you are ready." : null}
      >
        {staged && (
          <Btn variant="ghost" size="sm" onClick={() => void discardDraft()} disabled={saving}>
            Discard draft
          </Btn>
        )}
        <Btn size="sm" onClick={() => void save()} disabled={saving || !dirty}>
          {saving ? "Saving…" : "Save draft"}
        </Btn>
      </ActionBar>
    </div>
  );
}
