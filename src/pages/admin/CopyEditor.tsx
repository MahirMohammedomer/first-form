import { useEffect, useMemo, useRef, useState } from "react";
import { dict, type Lang } from "../../i18n";
import { useCMS } from "../../context/CMSContext";
import { resetDoc, saveDoc } from "../../lib/adminApi";
import { cn } from "../../utils/cn";
import { ArrowRight, X } from "../../components/Icons";
import { Badge, Banner, Btn, Card, Field, StringList, Toggle, inputCls, textareaCls } from "./ui";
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
  const { doc, ready, refresh } = useCMS();
  const [lang, setLang] = useState<Lang>("en");
  const [draft, setDraft] = useState<Json | null>(null);
  const [initial, setInitial] = useState<Json | null>(null);
  const [section, setSection] = useState<string>("hero");
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ tone: "error" | "success"; text: string } | null>(null);
  const seeded = useRef<Lang | null>(null);

  const other: Lang = lang === "en" ? "am" : "en";
  const base = dict[lang] as unknown as Json;

  // Seed the draft once the CMS has answered, and again whenever the language changes.
  useEffect(() => {
    if (!ready || seeded.current === lang) return;
    const next = stripRecordLists(doc[lang] as unknown as Json);
    setDraft(next);
    setInitial(next);
    seeded.current = lang;
    setSection((current) => (current in (next as object) ? current : "hero"));
  }, [ready, lang, doc]);

  const dirty = Boolean(draft && initial && JSON.stringify(draft) !== JSON.stringify(initial));

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const sections = useMemo(() => (draft && typeof draft === "object" ? Object.keys(draft) : []), [draft]);

  const editedCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    if (!draft || !base) return counts;
    for (const key of sections) {
      counts[key] = countDiff((draft as Record<string, Json>)[key] ?? null, (base as Record<string, Json>)[key] ?? null, [key]);
    }
    return counts;
  }, [draft, base, sections]);

  const totalEdited = Object.values(editedCounts).reduce((a, b) => a + b, 0);

  const matches = useMemo(() => {
    if (!query.trim() || !draft) return [];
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
    walk(draft, []);
    return found;
  }, [query, draft]);

  const onUpdate = (path: Path, value: Json) => {
    setDraft((current) => (current === null ? current : setAt(current, path, value)));
    setMessage(null);
  };

  async function save() {
    if (!draft) return;
    setSaving(true);
    setMessage(null);
    try {
      await saveDoc(lang, draft);
      setInitial(clone(draft));
      await refresh();
      setMessage({ tone: "success", text: "Saved. The website now shows this copy." });
    } catch (err) {
      setMessage({ tone: "error", text: err instanceof Error ? err.message : "Could not save" });
    } finally {
      setSaving(false);
    }
  }

  async function resetAll() {
    if (!window.confirm(`Reset every text field in ${lang === "en" ? "English" : "Amharic"} back to the original copy?`)) return;
    setSaving(true);
    try {
      await resetDoc(lang);
      const next = dict[lang] as unknown as Json;
      setDraft(clone(next));
      setInitial(clone(next));
      await refresh();
      setMessage({ tone: "success", text: "Text restored to the original copy." });
    } catch (err) {
      setMessage({ tone: "error", text: err instanceof Error ? err.message : "Could not reset" });
    } finally {
      setSaving(false);
    }
  }

  if (!ready || !draft) {
    return <Card title="Text">Loading the content…</Card>;
  }

  return (
    <div className="space-y-4">
      <Card
        title="Text on the site"
        description="Every heading, paragraph, button label and form hint, in both languages. Choose a section, edit the fields, then save."
        actions={
          <div className="inline-flex rounded-full bg-ink-100 p-1">
            {(["en", "am"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => {
                  if (dirty && !window.confirm("You have unsaved changes. Switch language and lose them?")) return;
                  setLang(l);
                }}
                className={cn(
                  "h-8 rounded-full px-3 text-[12.5px] font-medium transition",
                  lang === l ? "bg-white text-ink-950 shadow-sm" : "text-ink-500 hover:text-ink-800",
                )}
              >
                {l === "en" ? "English" : "አማርኛ"}
              </button>
            ))}
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-2">
          <input
            className={cn(inputCls, "max-w-xs")}
            placeholder="Search any text on the site…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {totalEdited > 0 && <Badge tone="amber">{totalEdited} edited</Badge>}
          <span className="text-[12px] text-ink-400">Editing {lang === "en" ? "English" : "Amharic"}</span>
        </div>

        {!query && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {sections.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSection(key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition",
                  section === key
                    ? "border-ink-950 bg-ink-950 text-white"
                    : "border-ink-200 bg-white text-ink-600 hover:border-ink-400",
                )}
              >
                {labelFor([key])}
                {editedCounts[key] > 0 && (
                  <span className={cn("rounded-full px-1.5 text-[10px] font-bold", section === key ? "bg-white/20" : "bg-amber-100 text-amber-800")}>
                    {editedCounts[key]}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </Card>

      {query ? (
        <Card title={`${matches.length} match${matches.length === 1 ? "" : "es"}`} description={`Results for “${query}” in ${lang === "en" ? "English" : "Amharic"}.`}>
          {matches.length === 0 ? (
            <Banner tone="info">Nothing matched. Try a shorter word.</Banner>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {matches.map((path) => (
                <Node
                  key={path.join(".")}
                  path={path}
                  value={getAt(draft, path)}
                  base={getAt(base, path)}
                  other={getAt(doc[other] as unknown as Json, path)}
                  onUpdate={onUpdate}
                />
              ))}
            </div>
          )}
        </Card>
      ) : (
        <Card className="relative">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-ink-950">{labelFor([section])}</h3>
            <button
              type="button"
              onClick={() => {
                const next = setAt(draft, [section], (base as Record<string, Json>)[section] ?? null);
                setDraft(next);
              }}
              className="text-[12px] font-medium text-ink-400 underline decoration-dotted hover:text-ink-700"
            >
              reset this section
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Node
              path={[section]}
              value={(draft as Record<string, Json>)[section] ?? null}
              base={(base as Record<string, Json>)[section] ?? null}
              other={getAt(doc[other] as unknown as Json, [section])}
              onUpdate={onUpdate}
            />
          </div>
          {message && (
            <div className="mt-4">
              <Banner tone={message.tone}>{message.text}</Banner>
            </div>
          )}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/8 pt-4">
            <Btn variant="secondary" size="sm" onClick={resetAll} disabled={saving}>
              Reset all {lang === "en" ? "English" : "Amharic"} text
            </Btn>
            <div className="flex items-center gap-2">
              <span className={cn("text-[12.5px] font-medium", dirty ? "text-amber-700" : "text-ink-400")}>
                {saving ? "Saving…" : dirty ? "Unsaved changes" : "All changes saved"}
              </span>
              <Btn onClick={save} disabled={saving || !dirty}>
                Save changes <ArrowRight width={14} height={14} />
              </Btn>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
