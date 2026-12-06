import { useEffect, useMemo, useRef, useState } from "react";
import { dict, type Lang } from "../../i18n";
import { PAGES } from "../../content/pages";
import { useCMS } from "../../context/CMSContext";
import { mergeDoc } from "../../lib/cms";
import { cn } from "../../utils/cn";
import { X } from "../../components/Icons";
import { ActionBar, Badge, Banner, Btn, Card, DraftChip, Field, Segmented, StringList, Toggle, inputCls, textareaCls } from "./ui";
import { useDrafts } from "./DraftsProvider";
import { clone, getAt, labelFor, setAt, type Json, type Path } from "./paths";

/** Lists that live in their own tables, so they are not edited here. */
const RECORD_PATHS: Record<string, string> = {
  "showcase.projects": "Projects are edited in the Projects tab (name, URL, screenshot, order).",
  "pricing.plans": "Plans, prices and feature lists are edited in the Plans tab.",
  "faq.items": "Questions and answers are edited in the FAQ tab.",
};

const LONG_KEYS = new Set([
  "subtitle",
  "desc",
  "quote",
  "body",
  "a",
  "note",
  "message",
  "lockBody",
  "codeHint",
  "formSubtitle",
  "thanksBody",
  "errorBody",
  "successBody",
  "tagline",
  "headline",
  "description",
  "micro",
  "liveNote",
  "privacy",
  "consent",
  "pendingNote",
  "emptyBody",
  "onPhone",
  "hint",
]);

function stripRecordLists(doc: Json): Json {
  const copy = clone(doc) as Record<string, Json>;
  for (const key of Object.keys(RECORD_PATHS)) {
    const [head, tail] = key.split(".");
    const node = copy[head];
    if (node && typeof node === "object" && !Array.isArray(node)) {
      delete (node as Record<string, Json>)[tail];
    }
  }
  return copy as Json;
}

function countDiff(current: Json, base: Json, path: Path = [], skipRoot = false): number {
  if (RECORD_PATHS[path.join(".")]) return 0;
  if (Array.isArray(current) || Array.isArray(base)) {
    const a = Array.isArray(current) ? current : [];
    const b = Array.isArray(base) ? base : [];
    if (JSON.stringify(a) !== JSON.stringify(b)) {
      if (a.every((v) => typeof v === "string")) return 1;
    }
    let total = 0;
    const len = Math.max(a.length, b.length);
    for (let i = 0; i < len; i++) total += countDiff(a[i] ?? null, b[i] ?? null, [...path, i]);
    return total;
  }
  if (current && typeof current === "object" && base && typeof base === "object") {
    const keys = new Set([...Object.keys(current as object), ...Object.keys(base as object)]);
    let total = 0;
    for (const key of keys) {
      total += countDiff(
        (current as Record<string, Json>)[key] ?? null,
        (base as Record<string, Json>)[key] ?? null,
        [...path, key],
      );
    }
    return total;
  }
  if (skipRoot) return 0;
  return JSON.stringify(current) === JSON.stringify(base) ? 0 : 1;
}

/* ------------------------------------------------------------------ nodes */

interface NodeProps {
  path: Path;
  value: Json;
  base: Json;
  other: Json;
  onUpdate: (path: Path, value: Json) => void;
}

function Node({ path, value, base, other, onUpdate }: NodeProps) {
  const recordPath = path.join(".");
  if (RECORD_PATHS[recordPath]) {
    return (
      <div className="sm:col-span-2">
        <Banner tone="info">{RECORD_PATHS[recordPath]}</Banner>
      </div>
    );
  }

  if (Array.isArray(value)) {
    const baseArr = Array.isArray(base) ? base : [];
    const allStrings = value.every((item) => typeof item === "string");
    const otherArr = Array.isArray(other) ? other : [];

    if (allStrings) {
      return (
        <div className="sm:col-span-2">
          <span className="mb-1 block text-[12.5px] font-medium text-ink-700">{labelFor(path)}</span>
          <StringList
            value={value as string[]}
            onChange={(next) => onUpdate(path, next)}
            addLabel={`Add ${labelFor(path).split(" · ").pop()?.toLowerCase() ?? "item"}`}
          />
        </div>
      );
    }

    return (
      <div className="sm:col-span-2">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[12.5px] font-medium text-ink-700">
            {labelFor(path)} <span className="text-ink-400">({value.length})</span>
          </span>
          <Btn
            variant="secondary"
            size="sm"
            type="button"
            onClick={() => {
              const template = baseArr[0] ?? value[0] ?? "";
              onUpdate(path, [...value, clone(template)]);
            }}
          >
            + Add item
          </Btn>
        </div>
        <div className="space-y-3">
          {value.map((item, index) => (
            <div key={index} className="rounded-xl border border-ink-200 bg-ink-50/50 p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">Item {index + 1}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Move up"
                    disabled={index === 0}
                    onClick={() => {
                      const next = [...value];
                      [next[index - 1], next[index]] = [next[index], next[index - 1]];
                      onUpdate(path, next);
                    }}
                    className="grid h-7 w-7 place-items-center rounded-md text-ink-500 transition hover:bg-white disabled:opacity-30"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    disabled={index === value.length - 1}
                    onClick={() => {
                      const next = [...value];
                      [next[index + 1], next[index]] = [next[index], next[index + 1]];
                      onUpdate(path, next);
                    }}
                    className="grid h-7 w-7 place-items-center rounded-md text-ink-500 transition hover:bg-white disabled:opacity-30"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => onUpdate(path, value.filter((_, i) => i !== index))}
                    className="grid h-7 w-7 place-items-center rounded-md text-ink-400 transition hover:bg-rose-50 hover:text-rose-600"
                  >
                    <X width={14} height={14} />
                  </button>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Node
                  path={[...path, index]}
                  value={item}
                  base={baseArr[index] ?? null}
                  other={otherArr[index] ?? null}
                  onUpdate={(childPath, next) => onUpdate(childPath, next)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (value && typeof value === "object") {
    const baseObj = base && typeof base === "object" && !Array.isArray(base) ? (base as Record<string, Json>) : {};
    const otherObj = other && typeof other === "object" && !Array.isArray(other) ? (other as Record<string, Json>) : {};
    const keys = Array.from(new Set([...Object.keys(baseObj), ...Object.keys(value)]));

    return (
      <>
        {keys.map((key) => (
          <Node
            key={key}
            path={[...path, key]}
            value={(value as Record<string, Json>)[key] ?? null}
            base={baseObj[key] ?? null}
            other={otherObj[key] ?? null}
            onUpdate={onUpdate}
          />
        ))}
      </>
    );
  }

  const key = String(path[path.length - 1] ?? "");
  const stringValue = typeof value === "string" ? value : value === null ? "" : String(value);
  const baseString = typeof base === "string" ? base : "";
  const otherString = typeof other === "string" ? other : "";
  const changed = JSON.stringify(value) !== JSON.stringify(base);
  const lostText = baseString.trim() !== "" && stringValue.trim() === "";
  const useTextarea = stringValue.length > 70 || baseString.length > 70 || stringValue.includes("\n") || LONG_KEYS.has(key);

  if (typeof value === "boolean") {
    return (
      <div className="sm:col-span-2">
        <Toggle checked={value} onChange={(next) => onUpdate(path, next)} label={labelFor(path)} />
      </div>
    );
  }

  if (typeof value === "number") {
    return (
      <Field label={labelFor(path)} other={otherString || undefined}>
        <input
          type="number"
          className={inputCls}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onUpdate(path, e.target.value === "" ? 0 : Number(e.target.value))}
        />
      </Field>
    );
  }

  return (
    <div className={cn(useTextarea && "sm:col-span-2")}>
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className="text-[12.5px] font-medium text-ink-700">{labelFor(path)}</span>
        <span className="flex items-center gap-1.5">
          {changed && <Badge tone="amber">edited</Badge>}
          {changed && base !== null && (
            <button
              type="button"
              onClick={() => onUpdate(path, base)}
              className="text-[11px] font-medium text-ink-400 underline decoration-dotted hover:text-ink-700"
            >
              undo
            </button>
          )}
        </span>
      </div>
      {useTextarea ? (
        <textarea
          rows={Math.min(8, Math.max(2, Math.ceil(stringValue.length / 70) + 1))}
          className={cn(textareaCls, lostText && "border-amber-400 bg-amber-50/40")}
          value={stringValue}
          onChange={(e) => onUpdate(path, e.target.value)}
        />
      ) : (
        <input
          className={cn(inputCls, lostText && "border-amber-400 bg-amber-50/40")}
          value={stringValue}
          onChange={(e) => onUpdate(path, e.target.value)}
        />
      )}
      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
        <span className="font-mono text-[10.5px] text-ink-300">{path.join(".")}</span>
        <span className="text-[10.5px] text-ink-300">· {stringValue.length} chars</span>
        {lostText && <span className="text-[10.5px] font-medium text-amber-700">empty — this line will be blank on the site</span>}
      </div>
      {otherString && (
        <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-ink-400" title={otherString}>
          <span className="font-semibold text-ink-300">other language: </span>
          {otherString}
        </p>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- editor */

export function CopyEditor() {
  const { doc, ready } = useCMS();
  const { stage, discard, draftFor } = useDrafts();
  const [lang, setLang] = useState<Lang>("en");
  const [value, setValue] = useState<Json | null>(null);
  const [seed, setSeed] = useState<Json | null>(null);
  const [section, setSection] = useState<string>("hero");
  /** Which inner page is open inside the `pages` section. */
  const [pageKey, setPageKey] = useState<string>(PAGES[0]?.key ?? "services");
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ tone: "error" | "success"; text: string } | null>(null);
  const seededLang = useRef<Lang | null>(null);
  const seededPayload = useRef<unknown>(undefined);

  const other: Lang = lang === "en" ? "am" : "en";
  const base = dict[lang] as unknown as Json;
  const staged = draftFor<Json>("copy", lang);
  const isStaged = Boolean(staged);

  /* Seed from the saved draft when there is one, otherwise from the live copy.
     Re-seeding only happens when the language changes or the stored draft does,
     so typing is never thrown away mid-edit. */
  useEffect(() => {
    if (!ready) return;
    // A draft can be partial (the AI import may send a few sections). Layer it
    // over the live copy so every section — every page — stays reachable.
    const next = staged
      ? (mergeDoc(doc[lang] as unknown as Json, staged) as Json)
      : stripRecordLists(doc[lang] as unknown as Json);
    const langChanged = seededLang.current !== lang;
    const payloadChanged = seededPayload.current !== staged;
    if (!langChanged && !payloadChanged && value) return;
    seededLang.current = lang;
    seededPayload.current = staged;
    setValue(clone(next));
    setSeed(clone(next));
    setSection((current) => (current in (next as object) ? current : (Object.keys(next as object)[0] ?? "hero")));
  }, [ready, lang, doc, staged, value]);

  const dirty = Boolean(value && seed && JSON.stringify(value) !== JSON.stringify(seed));

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const sections = useMemo(() => (value && typeof value === "object" ? Object.keys(value) : []), [value]);

  const editedCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    if (!value || !base) return counts;
    for (const key of sections) {
      counts[key] = countDiff((value as Record<string, Json>)[key] ?? null, (base as Record<string, Json>)[key] ?? null, [key]);
    }
    return counts;
  }, [value, base, sections]);

  const totalEdited = Object.values(editedCounts).reduce((a, b) => a + b, 0);

  /** How many fields each inner page has changed — shown on the page chips. */
  const editedPages = useMemo(() => {
    const counts: Record<string, number> = {};
    if (!value || !base) return counts;
    const current = (value as Record<string, Json>).pages;
    const original = (base as Record<string, Json>).pages;
    if (!current || typeof current !== "object") return counts;
    for (const page of PAGES) {
      counts[page.key] = countDiff(getAt(current, [page.key]), getAt(original, [page.key]), ["pages", page.key]);
    }
    return counts;
  }, [value, base]);

  const matches = useMemo(() => {
    if (!query.trim() || !value) return [];
    const needle = query.toLowerCase();
    const found: Path[] = [];
    const walk = (node: Json, path: Path) => {
      if (found.length > 60) return;
      if (RECORD_PATHS[path.join(".")]) return;
      if (Array.isArray(node)) {
        if (node.every((v) => typeof v === "string")) {
          if (node.some((v) => String(v).toLowerCase().includes(needle)) || labelFor(path).toLowerCase().includes(needle)) {
            found.push(path);
          }
          return;
        }
        node.forEach((item, i) => walk(item, [...path, i]));
        return;
      }
      if (node && typeof node === "object") {
        for (const [key, child] of Object.entries(node)) walk(child as Json, [...path, key]);
        return;
      }
      if (String(node ?? "").toLowerCase().includes(needle) || labelFor(path).toLowerCase().includes(needle)) {
        found.push(path);
      }
    };
    walk(value, []);
    return found;
  }, [query, value]);

  const onUpdate = (path: Path, next: Json) => {
    setValue((current) => (current === null ? current : setAt(current, path, next)));
    setMessage(null);
  };

  /** Where the fields on screen write to: the section, or one page inside it. */
  const editPath: Path = section === "pages" ? ["pages", pageKey] : [section];
  const editValue = value ? getAt(value, editPath) : null;
  const editBase = getAt(base, editPath);
  const editOther = getAt(doc[other] as unknown as Json, editPath);
  const openPage = PAGES.find((page) => page.key === pageKey);

  async function save() {
    if (!value) return;
    setSaving(true);
    setMessage(null);
    try {
      await stage("copy", lang, value);
      setSeed(clone(value));
      setMessage({ tone: "success", text: "Saved as a draft. The live site keeps the old words until you publish." });
    } catch (err) {
      setMessage({ tone: "error", text: err instanceof Error ? err.message : "Could not save the draft" });
    } finally {
      setSaving(false);
    }
  }

  async function discardDraft() {
    if (!window.confirm(`Throw away the saved ${lang === "en" ? "English" : "Amharic"} draft? The live copy stays exactly as it is.`)) return;
    setSaving(true);
    setMessage(null);
    try {
      if (isStaged) await discard("copy", lang);
      const live = stripRecordLists(doc[lang] as unknown as Json);
      seededPayload.current = null;
      setValue(clone(live));
      setSeed(clone(live));
      setMessage({ tone: "success", text: "Draft thrown away. This is the live copy again." });
    } catch (err) {
      setMessage({ tone: "error", text: err instanceof Error ? err.message : "Could not discard the draft" });
    } finally {
      setSaving(false);
    }
  }

  async function resetAll() {
    if (!window.confirm(`Stage the original ${lang === "en" ? "English" : "Amharic"} copy again? Publish to put it on the site.`)) return;
    const original = stripRecordLists(dict[lang] as unknown as Json);
    setSaving(true);
    setMessage(null);
    try {
      await stage("copy", lang, original);
      setValue(clone(original));
      setSeed(clone(original));
      setMessage({ tone: "success", text: "Original copy staged. Publish to restore it on the site." });
    } catch (err) {
      setMessage({ tone: "error", text: err instanceof Error ? err.message : "Could not reset the copy" });
    } finally {
      setSaving(false);
    }
  }

  function switchLang(next: Lang) {
    if (next === lang) return;
    if (dirty && !window.confirm("This section has changes you have not saved as a draft. Switch language and lose them?")) return;
    setQuery("");
    setLang(next);
  }

  if (!ready || !value) {
    return <Card title="Text">Loading the content…</Card>;
  }

  const sectionList = (compact: boolean) =>
    sections.map((key) => {
      const active = !query && section === key;
      const count = editedCounts[key] ?? 0;
      return (
        <button
          key={key}
          type="button"
          onClick={() => {
            setQuery("");
            setSection(key);
          }}
          className={cn(
            compact
              ? "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium transition"
              : "flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-[12.5px] font-medium transition",
            active
              ? compact
                ? "bg-ink-950 text-white"
                : "bg-white text-ink-950 shadow-[0_1px_2px_rgba(16,24,40,0.1)]"
              : compact
                ? "bg-white/70 text-ink-600"
                : "text-ink-600 hover:bg-white/70 hover:text-ink-900",
          )}
        >
          <span className={cn(compact ? "" : "truncate")}>{labelFor([key])}</span>
          {count > 0 && (
            <span
              className={cn(
                "rounded-full px-1.5 text-[10px] font-bold",
                active && compact ? "bg-white/25 text-white" : "bg-amber-100 text-amber-800",
                compact ? "" : "ml-auto",
              )}
            >
              {count}
            </span>
          )}
        </button>
      );
    });

  return (
    <div className="space-y-4">
      <Card className="!p-4 sm:!p-5">
        <div className="flex flex-wrap items-center gap-3">
          <Segmented
            label="Language"
            value={lang}
            onChange={switchLang}
            options={[
              { value: "en", label: "English" },
              { value: "am", label: "አማርኛ" },
            ]}
          />
          <div className="min-w-0 flex-1">
            <input
              className={cn(inputCls, "max-w-md")}
              placeholder="Search any text on the site…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            {isStaged && <DraftChip>Draft</DraftChip>}
            {totalEdited > 0 && <Badge tone="amber">{totalEdited} edited</Badge>}
          </div>
        </div>

        {!query && (
          <div className="no-scrollbar -mx-1 mt-3 flex gap-1.5 overflow-x-auto px-1 pb-0.5 xl:hidden">{sectionList(true)}</div>
        )}
      </Card>

      <div className="grid gap-4 xl:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="hidden xl:block">
          <div className="sticky top-6">
            <p className="px-2.5 pb-1.5 text-[10.5px] font-bold tracking-[0.16em] text-ink-400 uppercase">Sections</p>
            <div className="space-y-0.5">{sectionList(false)}</div>
            <p className="mt-3 px-2.5 text-[11px] leading-snug text-ink-400">
              {totalEdited > 0 ? `${totalEdited} field${totalEdited === 1 ? "" : "s"} differ from the original copy.` : "Every field matches the original copy."}
            </p>
          </div>
        </aside>

        <div className="min-w-0 space-y-4">
          {query ? (
            <Card
              title={`${matches.length} match${matches.length === 1 ? "" : "es"}`}
              description={`Results for “${query}” in ${lang === "en" ? "English" : "Amharic"}.`}
            >
              {matches.length === 0 ? (
                <Banner tone="info">Nothing matched. Try a shorter word.</Banner>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {matches.map((path) => (
                    <Node
                      key={path.join(".")}
                      path={path}
                      value={getAt(value, path)}
                      base={getAt(base, path)}
                      other={getAt(doc[other] as unknown as Json, path)}
                      onUpdate={onUpdate}
                    />
                  ))}
                </div>
              )}
            </Card>
          ) : (
            <Card>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[15.5px] font-semibold tracking-tight text-ink-950">
                  {labelFor([section])}
                  {openPage && <span className="ml-2 font-mono text-[11.5px] font-normal text-ink-400">{openPage.path}</span>}
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPreview((current) => !current)}
                    className="text-[12px] font-medium text-ink-500 underline decoration-dotted underline-offset-2 hover:text-ink-900"
                  >
                    {preview ? "Hide preview" : "Preview"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setValue(setAt(value, editPath, clone(editBase)));
                      setMessage(null);
                    }}
                    className="text-[12px] font-medium text-ink-400 underline decoration-dotted underline-offset-2 hover:text-ink-700"
                  >
                    reset section
                  </button>
                </div>
              </div>

              {section === "pages" && (
                <div className="mb-5 rounded-2xl bg-[#f7f5ee] p-3">
                  <p className="px-1 pb-2 text-[11px] font-bold tracking-[0.14em] text-ink-400 uppercase">Page</p>
                  <div className="flex flex-wrap gap-1.5">
                    {PAGES.map((page) => {
                      const active = pageKey === page.key;
                      const count = editedPages[page.key] ?? 0;
                      return (
                        <button
                          key={page.key}
                          type="button"
                          onClick={() => setPageKey(page.key)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium transition",
                            active ? "bg-ink-950 text-white" : "bg-white text-ink-600 hover:text-ink-950",
                          )}
                        >
                          {page.label}
                          {count > 0 && (
                            <span className={cn("rounded-full px-1.5 text-[10px] font-bold", active ? "bg-white/25 text-white" : "bg-amber-100 text-amber-800")}>
                              {count}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <Node key={editPath.join(".")} path={editPath} value={editValue} base={editBase} other={editOther} onUpdate={onUpdate} />
              </div>

              {preview && <Preview value={editValue} path={editPath} />}

              {message && (
                <div className="mt-4">
                  <Banner tone={message.tone}>{message.text}</Banner>
                </div>
              )}

              <ActionBar
                status={
                  <span className={cn(dirty ? "text-amber-700" : "text-ink-500")}>
                    {saving ? "Saving…" : dirty ? "Unsaved edits" : isStaged ? "Draft saved · not live" : "Live copy"}
                  </span>
                }
                detail={dirty ? "Save the draft to keep these changes." : isStaged ? "Publish from the sidebar when you are ready." : null}
              >
                {isStaged && (
                  <Btn variant="ghost" size="sm" onClick={() => void discardDraft()} disabled={saving}>
                    Discard draft
                  </Btn>
                )}
                <Btn variant="secondary" size="sm" onClick={() => void resetAll()} disabled={saving}>
                  Reset {lang === "en" ? "English" : "Amharic"}
                </Btn>
                <Btn size="sm" onClick={() => void save()} disabled={saving || !dirty}>
                  {saving ? "Saving…" : "Save draft"}
                </Btn>
              </ActionBar>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

/** Read-only rendering of the section, so the owner can see the words as prose. */
function Preview({ value, path }: { value: Json; path: Path }) {
  const rows: Array<{ label: string; text: string }> = [];
  const walk = (node: Json, at: Path) => {
    if (rows.length > 60) return;
    if (Array.isArray(node)) {
      if (node.length && node.every((item) => typeof item === "string")) {
        rows.push({ label: labelFor(at), text: node.join(" · ") });
        return;
      }
      node.forEach((item, i) => walk(item as Json, [...at, i]));
      return;
    }
    if (node && typeof node === "object") {
      for (const [key, child] of Object.entries(node)) walk(child as Json, [...at, key]);
      return;
    }
    if (typeof node === "boolean" || node === null) return;
    const text = String(node ?? "").trim();
    if (text) rows.push({ label: labelFor(at), text });
  };
  walk(value, path);

  return (
    <div className="mt-5 rounded-2xl bg-[#faf9f6] p-4 ring-1 ring-ink-900/5">
      <p className="text-[10.5px] font-bold tracking-[0.14em] text-ink-400 uppercase">As a visitor reads it</p>
      {rows.length === 0 ? (
        <p className="mt-2 text-[12.5px] text-ink-500">This section has no text yet.</p>
      ) : (
        <div className="mt-2.5 space-y-3">
          {rows.map((row, i) => (
            <div key={`${row.label}-${i}`}>
              <p className="text-[10.5px] tracking-[0.1em] text-ink-400 uppercase">{row.label}</p>
              <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-900">{row.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
