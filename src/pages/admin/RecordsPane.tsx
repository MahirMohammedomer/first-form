import { useMemo, useState } from "react";
import { ACCENT_PRESETS, type Faq, type Package, type Project } from "../../lib/cms";
import { useCMS } from "../../context/CMSContext";
import { deleteFaq, deletePackage, deleteProject, saveFaq, savePackage, saveProject } from "../../lib/adminApi";
import { cn } from "../../utils/cn";
import { Badge, Btn, Card, Empty, Field, ImagePicker, LinesEditor, Toggle, inputCls, selectCls, textareaCls } from "./ui";

type Msg = { id: string; tone: "error" | "success"; text: string } | null;

/* --------------------------------------------------------------- projects */

export function ProjectsPane() {
  const { projects, refresh } = useCMS();
  const [drafts, setDrafts] = useState<Record<string, Project>>({});
  const [open, setOpen] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<Msg>(null);

  const list = useMemo(() => [...projects].sort((a, b) => a.sort_order - b.sort_order), [projects]);

  function draftFor(row: Project): Project {
    return drafts[row.id] ?? row;
  }

  function patch(id: string, changes: Partial<Project>) {
    setDrafts((current) => {
      const base = current[id] ?? projects.find((p) => p.id === id);
      if (!base) return current;
      return { ...current, [id]: { ...base, ...changes } };
    });
    setMsg(null);
  }

  async function save(row: Project) {
    setBusy(row.id);
    try {
      await saveProject(row);
      await refresh();
      setDrafts((current) => {
        const next = { ...current };
        delete next[row.id];
        return next;
      });
      setMsg({ id: row.id, tone: "success", text: "Saved." });
      setOpen(null);
    } catch (err) {
      setMsg({ id: row.id, tone: "error", text: err instanceof Error ? err.message : "Could not save" });
    } finally {
      setBusy(null);
    }
  }

  async function remove(row: Project) {
    if (!window.confirm(`Delete “${row.name_en}” from the showcase?`)) return;
    setBusy(row.id);
    try {
      await deleteProject(row.id);
      await refresh();
    } catch (err) {
      setMsg({ id: row.id, tone: "error", text: err instanceof Error ? err.message : "Could not delete" });
    } finally {
      setBusy(null);
    }
  }

  function add() {
    const id = `project-${Date.now().toString(36)}`;
    const row: Project = {
      id,
      name_en: "",
      name_am: "",
      category_en: "",
      category_am: "",
      description_en: "",
      description_am: "",
      tags_en: [],
      tags_am: [],
      url: "",
      image_url: "",
      accent: ACCENT_PRESETS[0].classes,
      featured: false,
      visible: true,
      sort_order: (list.at(-1)?.sort_order ?? 0) + 1,
    };
    setDrafts((current) => ({ ...current, [id]: row }));
    setOpen(id);
  }

  return (
    <Card
      title="Projects in the showcase"
      description="Each card on the work carousel. Leave the screenshot empty to let the site capture a live preview of the URL."
      actions={<Btn size="sm" onClick={add}>+ New project</Btn>}
    >
      {list.length === 0 ? (
        <Empty>No projects yet. Add the first one.</Empty>
      ) : (
        <ul className="space-y-2">
          {list.map((row) => {
            const draft = draftFor(row);
            const isOpen = open === row.id;
            const thumb = draft.image_url || "";
            return (
              <li key={row.id} className="rounded-xl border border-ink-200">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : row.id)}
                  className="flex w-full items-center gap-3 p-3 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-ink-100 bg-gradient-to-br from-ink-100 to-white">
                    {thumb ? <img src={thumb} alt="" className="h-full w-full object-cover" /> : null}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-[14px] font-semibold text-ink-950">{draft.name_en || "Untitled project"}</span>
                      {draft.featured && <Badge tone="amber">featured</Badge>}
                      {!draft.visible && <Badge tone="ink">hidden</Badge>}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-ink-500">
                      {draft.name_am || "—"} · {draft.category_en || "no category"} · order {draft.sort_order}
                    </span>
                  </span>
                  <span className="text-[12px] text-ink-400">{isOpen ? "Close" : "Edit"}</span>
                </button>

                {isOpen && (
                  <div className="border-t border-ink-200 p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Name · English">
                        <input className={inputCls} value={draft.name_en} onChange={(e) => patch(row.id, { name_en: e.target.value })} />
                      </Field>
                      <Field label="Name · አማርኛ">
                        <input className={inputCls} value={draft.name_am} onChange={(e) => patch(row.id, { name_am: e.target.value })} />
                      </Field>
                      <Field label="Category · English">
                        <input className={inputCls} value={draft.category_en} onChange={(e) => patch(row.id, { category_en: e.target.value })} />
                      </Field>
                      <Field label="Category · አማርኛ">
                        <input className={inputCls} value={draft.category_am} onChange={(e) => patch(row.id, { category_am: e.target.value })} />
                      </Field>
                      <Field label="Description · English" wide>
                        <textarea rows={2} className={textareaCls} value={draft.description_en} onChange={(e) => patch(row.id, { description_en: e.target.value })} />
                      </Field>
                      <Field label="Description · አማርኛ" wide>
                        <textarea rows={2} className={textareaCls} value={draft.description_am} onChange={(e) => patch(row.id, { description_am: e.target.value })} />
                      </Field>
                      <Field label="Tags · English" hint="Comma separated, optional.">
                        <input
                          className={inputCls}
                          value={draft.tags_en.join(", ")}
                          onChange={(e) => patch(row.id, { tags_en: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })}
                        />
                      </Field>
                      <Field label="Tags · አማርኛ">
                        <input
                          className={inputCls}
                          value={draft.tags_am.join(", ")}
                          onChange={(e) => patch(row.id, { tags_am: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })}
                        />
                      </Field>
                      <Field label="Live URL" hint="Opens when the card is tapped.">
                        <input className={inputCls} value={draft.url} onChange={(e) => patch(row.id, { url: e.target.value })} placeholder="https://" />
                      </Field>
                      <Field label="Card colour">
                        <select
                          className={selectCls}
                          value={draft.accent}
                          onChange={(e) => patch(row.id, { accent: e.target.value })}
                        >
                          {ACCENT_PRESETS.map((preset) => (
                            <option key={preset.id} value={preset.classes}>
                              {preset.id}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Screenshot (optional)" wide hint="Upload a picture, or leave empty for an automatic live preview.">
                        <ImagePicker compact value={draft.image_url} onChange={(url) => patch(row.id, { image_url: url })} prefix={`project-${row.id}`} />
                      </Field>
                      <Field label="Order">
                        <input
                          type="number"
                          className={inputCls}
                          value={draft.sort_order}
                          onChange={(e) => patch(row.id, { sort_order: Number(e.target.value) })}
                        />
                      </Field>
                      <div className="flex flex-wrap items-center gap-4 pt-5">
                        <Toggle checked={draft.featured} onChange={(v) => patch(row.id, { featured: v })} label="Featured" />
                        <Toggle checked={draft.visible} onChange={(v) => patch(row.id, { visible: v })} label="Visible" />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Btn variant="secondary" size="sm" onClick={() => void remove(row)} disabled={busy === row.id}>
                          Delete
                        </Btn>
                        {msg?.id === row.id && (
                          <span className={cn("text-[12px]", msg.tone === "error" ? "text-rose-700" : "text-emerald-700")}>{msg.text}</span>
                        )}
                      </div>
                      <Btn size="sm" onClick={() => void save(draft)} disabled={busy === row.id}>
                        {busy === row.id ? "Saving…" : "Save project"}
                      </Btn>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

/* ------------------------------------------------------------------ plans */

export function PlansPane() {
  const { packages, refresh } = useCMS();
  const [drafts, setDrafts] = useState<Record<string, Package>>({});
  const [open, setOpen] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<Msg>(null);

  const list = useMemo(() => [...packages].sort((a, b) => a.sort_order - b.sort_order), [packages]);

  function patch(id: string, changes: Partial<Package>) {
    setDrafts((current) => {
      const base = current[id] ?? packages.find((p) => p.id === id);
      if (!base) return current;
      return { ...current, [id]: { ...base, ...changes } };
    });
    setMsg(null);
  }

  async function save(row: Package) {
    setBusy(row.id);
    try {
      await savePackage(row);
      await refresh();
      setDrafts((current) => {
        const next = { ...current };
        delete next[row.id];
        return next;
      });
      setMsg({ id: row.id, tone: "success", text: "Saved." });
      setOpen(null);
    } catch (err) {
      setMsg({ id: row.id, tone: "error", text: err instanceof Error ? err.message : "Could not save" });
    } finally {
      setBusy(null);
    }
  }

  async function remove(row: Package) {
    if (!window.confirm(`Delete the “${row.name_en}” plan?`)) return;
    setBusy(row.id);
    try {
      await deletePackage(row.id);
      await refresh();
    } catch (err) {
      setMsg({ id: row.id, tone: "error", text: err instanceof Error ? err.message : "Could not delete" });
    } finally {
      setBusy(null);
    }
  }

  function add() {
    const id = `plan-${Date.now().toString(36)}`;
    const row: Package = {
      id,
      name_en: "",
      name_am: "",
      amount: 0,
      price_en: "",
      price_am: "",
      currency_en: "ETB",
      currency_am: "ብር",
      description_en: "",
      description_am: "",
      cta_en: "Get free prototype",
      cta_am: "ነጻ ናሙና ያግኙ",
      features_en: [],
      features_am: [],
      featured: false,
      visible: true,
      sort_order: (list.at(-1)?.sort_order ?? 0) + 1,
    };
    setDrafts((current) => ({ ...current, [id]: row }));
    setOpen(id);
  }

  return (
    <Card
      title="Plans and prices"
      description="The three cards in the pricing section. Leave the amount empty for “custom quote” plans — the price field is what visitors actually see."
      actions={<Btn size="sm" onClick={add}>+ New plan</Btn>}
    >
      {list.length === 0 ? (
        <Empty>No plans yet.</Empty>
      ) : (
        <ul className="space-y-2">
          {list.map((row) => {
            const draft = drafts[row.id] ?? row;
            const isOpen = open === row.id;
            return (
              <li key={row.id} className="rounded-xl border border-ink-200">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : row.id)}
                  className="flex w-full flex-wrap items-center gap-3 p-3 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-[14px] font-semibold text-ink-950">{draft.name_en || "Untitled plan"}</span>
                      {draft.featured && <Badge tone="amber">popular</Badge>}
                      {!draft.visible && <Badge tone="ink">hidden</Badge>}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-ink-500">
                      {draft.amount === null || draft.amount === 0 ? draft.price_en || "custom quote" : `${draft.amount.toLocaleString("en-US")} ETB`} ·{" "}
                      {draft.features_en.length} features · order {draft.sort_order}
                    </span>
                  </span>
                  <span className="text-[12px] text-ink-400">{isOpen ? "Close" : "Edit"}</span>
                </button>

                {isOpen && (
                  <div className="border-t border-ink-200 p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Name • English">
                        <input className={inputCls} value={draft.name_en} onChange={(e) => patch(row.id, { name_en: e.target.value })} />
                      </Field>
                      <Field label="Name • አማርኛ">
                        <input className={inputCls} value={draft.name_am} onChange={(e) => patch(row.id, { name_am: e.target.value })} />
                      </Field>
                      <Field label="Amount in ETB" hint="Leave empty (or 0) for a custom-quote plan, and write the price text below.">
                        <input
                          type="number"
                          className={inputCls}
                          value={draft.amount ?? ""}
                          placeholder="e.g. 60000"
                          onChange={(e) => patch(row.id, { amount: e.target.value === "" ? null : Number(e.target.value) })}
                        />
                      </Field>
                      <Field label="Currency shown">
                        <input className={inputCls} value={draft.currency_en} onChange={(e) => patch(row.id, { currency_en: e.target.value })} />
                      </Field>
                      <Field label="Price text • English" hint="What visitors see, e.g. 60k. Blank = generated from the amount.">
                        <input className={inputCls} value={draft.price_en} onChange={(e) => patch(row.id, { price_en: e.target.value })} />
                      </Field>
                      <Field label="Price text • አማርኛ">
                        <input className={inputCls} value={draft.price_am} onChange={(e) => patch(row.id, { price_am: e.target.value })} />
                      </Field>
                      <Field label="Description • English" wide>
                        <textarea rows={2} className={textareaCls} value={draft.description_en} onChange={(e) => patch(row.id, { description_en: e.target.value })} />
                      </Field>
                      <Field label="Description • አማርኛ" wide>
                        <textarea rows={2} className={textareaCls} value={draft.description_am} onChange={(e) => patch(row.id, { description_am: e.target.value })} />
                      </Field>
                      <Field label="Button label • English">
                        <input className={inputCls} value={draft.cta_en} onChange={(e) => patch(row.id, { cta_en: e.target.value })} />
                      </Field>
                      <Field label="Button label • አማርኛ">
                        <input className={inputCls} value={draft.cta_am} onChange={(e) => patch(row.id, { cta_am: e.target.value })} />
                      </Field>
                      <Field label="Features • English">
                        <LinesEditor rows={5} value={draft.features_en} onChange={(next) => patch(row.id, { features_en: next })} />
                      </Field>
                      <Field label="Features • አማርኛ">
                        <LinesEditor rows={5} value={draft.features_am} onChange={(next) => patch(row.id, { features_am: next })} />
                      </Field>
                      <Field label="Order">
                        <input
                          type="number"
                          className={inputCls}
                          value={draft.sort_order}
                          onChange={(e) => patch(row.id, { sort_order: Number(e.target.value) })}
                        />
                      </Field>
                      <div className="flex flex-wrap items-center gap-4 pt-5">
                        <Toggle checked={draft.featured} onChange={(v) => patch(row.id, { featured: v })} label="Most popular" />
                        <Toggle checked={draft.visible} onChange={(v) => patch(row.id, { visible: v })} label="Visible" />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Btn variant="secondary" size="sm" onClick={() => void remove(row)} disabled={busy === row.id}>
                          Delete
                        </Btn>
                        {msg?.id === row.id && (
                          <span className={cn("text-[12px]", msg.tone === "error" ? "text-rose-700" : "text-emerald-700")}>{msg.text}</span>
                        )}
                      </div>
                      <Btn size="sm" onClick={() => void save(draft)} disabled={busy === row.id}>
                        {busy === row.id ? "Saving…" : "Save plan"}
                      </Btn>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

/* -------------------------------------------------------------------- faq */

export function FaqPane() {
  const { faqs, refresh } = useCMS();
  const [drafts, setDrafts] = useState<Record<string, Faq>>({});
  const [open, setOpen] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<Msg>(null);

  const list = useMemo(() => [...faqs].sort((a, b) => a.sort_order - b.sort_order), [faqs]);

  function patch(id: string, changes: Partial<Faq>) {
    setDrafts((current) => {
      const base = current[id] ?? faqs.find((f) => f.id === id);
      if (!base) return current;
      return { ...current, [id]: { ...base, ...changes } };
    });
    setMsg(null);
  }

  async function save(row: Faq) {
    setBusy(row.id);
    try {
      await saveFaq(row);
      await refresh();
      setDrafts((current) => {
        const next = { ...current };
        delete next[row.id];
        return next;
      });
      setMsg({ id: row.id, tone: "success", text: "Saved." });
      setOpen(null);
    } catch (err) {
      setMsg({ id: row.id, tone: "error", text: err instanceof Error ? err.message : "Could not save" });
    } finally {
      setBusy(null);
    }
  }

  async function remove(row: Faq) {
    if (!window.confirm("Delete this question?")) return;
    setBusy(row.id);
    try {
      await deleteFaq(row.id);
      await refresh();
    } catch (err) {
      setMsg({ id: row.id, tone: "error", text: err instanceof Error ? err.message : "Could not delete" });
    } finally {
      setBusy(null);
    }
  }

  function add() {
    const row: Faq = {
      id: crypto.randomUUID(),
      question_en: "",
      question_am: "",
      answer_en: "",
      answer_am: "",
      visible: true,
      sort_order: (list.at(-1)?.sort_order ?? 0) + 1,
    };
    setDrafts((current) => ({ ...current, [row.id]: row }));
    setOpen(row.id);
  }

  return (
    <Card
      title="Frequently asked questions"
      description="The accordion in the FAQ section, in both languages."
      actions={<Btn size="sm" onClick={add}>+ New question</Btn>}
    >
      {list.length === 0 ? (
        <Empty>No questions yet.</Empty>
      ) : (
        <ul className="space-y-2">
          {list.map((row) => {
            const draft = drafts[row.id] ?? row;
            const isOpen = open === row.id;
            return (
              <li key={row.id} className="rounded-xl border border-ink-200">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : row.id)}
                  className="flex w-full items-center gap-3 p-3 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-[14px] font-medium text-ink-950">{draft.question_en || "Untitled question"}</span>
                      {!draft.visible && <Badge tone="ink">hidden</Badge>}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-ink-500">{draft.question_am || "—"}</span>
                  </span>
                  <span className="text-[12px] text-ink-400">{isOpen ? "Close" : "Edit"}</span>
                </button>

                {isOpen && (
                  <div className="border-t border-ink-200 p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Question • English">
                        <input className={inputCls} value={draft.question_en} onChange={(e) => patch(row.id, { question_en: e.target.value })} />
                      </Field>
                      <Field label="Question • አማርኛ">
                        <input className={inputCls} value={draft.question_am} onChange={(e) => patch(row.id, { question_am: e.target.value })} />
                      </Field>
                      <Field label="Answer • English" wide>
                        <textarea rows={3} className={textareaCls} value={draft.answer_en} onChange={(e) => patch(row.id, { answer_en: e.target.value })} />
                      </Field>
                      <Field label="Answer • አማርኛ" wide>
                        <textarea rows={3} className={textareaCls} value={draft.answer_am} onChange={(e) => patch(row.id, { answer_am: e.target.value })} />
                      </Field>
                      <Field label="Order">
                        <input
                          type="number"
                          className={inputCls}
                          value={draft.sort_order}
                          onChange={(e) => patch(row.id, { sort_order: Number(e.target.value) })}
                        />
                      </Field>
                      <div className="pt-5">
                        <Toggle checked={draft.visible} onChange={(v) => patch(row.id, { visible: v })} label="Visible" />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Btn variant="secondary" size="sm" onClick={() => void remove(row)} disabled={busy === row.id}>
                          Delete
                        </Btn>
                        {msg?.id === row.id && (
                          <span className={cn("text-[12px]", msg.tone === "error" ? "text-rose-700" : "text-emerald-700")}>{msg.text}</span>
                        )}
                      </div>
                      <Btn size="sm" onClick={() => void save(draft)} disabled={busy === row.id}>
                        {busy === row.id ? "Saving…" : "Save question"}
                      </Btn>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
