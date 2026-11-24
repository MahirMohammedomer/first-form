import { dict, type Lang } from "../i18n";

/**
 * Reading a JSON file produced by an AI model.
 *
 * A model will happily return almost-JSON: a wrapper, a comment key, a number
 * where we wanted text, three sections instead of twenty-three. None of that
 * should either crash the dashboard or silently blank the website, so the file
 * is parsed, then normalised against the shape we already ship, then diffed so
 * the owner sees what will change before anything is written.
 */

export type Change = { lang: Lang; path: string; from: string; to: string };

export interface ImportPlan {
  /** The document to store per language, already normalised. */
  en?: unknown;
  am?: unknown;
  errors: string[];
  warnings: string[];
  info: string[];
  changes: Change[];
  /** How many leaf strings actually differ, per language. */
  counts: Record<Lang, number>;
  /** How many of the known sections the file provides. */
  sections: Record<Lang, number>;
  expectedSections: number;
  ignoredKeys: string[];
}

export const MAX_LISTED_CHANGES = 40;

const template = { en: dict.en as unknown, am: dict.am as unknown };

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Model output often carries `_comment` / `notes` helpers. Drop them. */
const isNoteKey = (key: string) => key.startsWith("_") || /^(comment|comments|notes?|instructions?)$/i.test(key);

function normalise(shape: unknown, incoming: unknown, path: string, ignored: Set<string>): unknown {
  if (shape === undefined || shape === null) return incoming;

  if (typeof shape === "string") {
    if (typeof incoming === "string") return incoming;
    if (typeof incoming === "number" || typeof incoming === "boolean") return String(incoming);
    if (incoming === null || incoming === undefined) return "";
    return shape;
  }

  if (typeof shape === "number") {
    if (typeof incoming === "number") return incoming;
    if (typeof incoming === "string" && incoming.trim() !== "" && Number.isFinite(Number(incoming))) return Number(incoming);
    return shape;
  }

  if (typeof shape === "boolean") {
    if (typeof incoming === "boolean") return incoming;
    if (incoming === "true" || incoming === "false") return incoming === "true";
    return shape;
  }

  if (Array.isArray(shape)) {
    if (!Array.isArray(incoming)) {
      ignored.add(path);
      return shape;
    }
    const sample = shape.find((item) => item !== null && item !== undefined);
    return incoming
      .filter((item) => item !== null && item !== undefined)
      .map((item, index) => normalise(sample, item, `${path}[${index}]`, ignored));
  }

  if (isObject(shape)) {
    if (!isObject(incoming)) {
      ignored.add(path);
      return shape;
    }
    const next: Record<string, unknown> = {};
    for (const key of Object.keys(shape)) {
      if (key in incoming) next[key] = normalise(shape[key], incoming[key], path ? `${path}.${key}` : key, ignored);
    }
    for (const key of Object.keys(incoming)) {
      if (!(key in shape) && !isNoteKey(key)) ignored.add(path ? `${path}.${key}` : key);
    }
    return next;
  }

  return incoming;
}

function walkChanges(shape: unknown, incoming: unknown, path: string, lang: Lang, out: Change[]) {
  if (typeof shape === "string") {
    const next = typeof incoming === "string" ? incoming : null;
    if (next !== null && next !== shape) out.push({ lang, path, from: shape, to: next });
    return;
  }
  if (Array.isArray(shape)) {
    if (!Array.isArray(incoming)) return;
    incoming.forEach((item, index) => walkChanges(shape[index] ?? shape[0], item, `${path}[${index}]`, lang, out));
    return;
  }
  if (isObject(shape)) {
    if (!isObject(incoming)) return;
    for (const key of Object.keys(incoming)) {
      walkChanges(shape[key], incoming[key], path ? `${path}.${key}` : key, lang, out);
    }
  }
}

function countSections(shape: unknown, incoming: unknown): number {
  if (!isObject(shape) || !isObject(incoming)) return 0;
  return Object.keys(shape).filter((key) => key in incoming).length;
}

/** Rough guard rails: a string that grows a lot is the usual way a layout breaks. */
function layoutWarnings(shape: unknown, incoming: unknown, path: string, out: string[]) {
  if (typeof shape === "string" && typeof incoming === "string") {
    const trimmed = incoming.trim();
    if (!trimmed && shape.trim()) {
      out.push(`${path} is empty — the site will show a blank space there.`);
      return;
    }
    const ceiling = Math.max(24, Math.round(shape.length * 1.7) + 12);
    if (trimmed.length > ceiling && trimmed.length > 28) {
      out.push(`${path} grew from ${shape.length} to ${trimmed.length} characters — check it on a phone.`);
    }
    return;
  }
  if (Array.isArray(shape)) {
    if (!Array.isArray(incoming)) return;
    if (incoming.length !== shape.length) {
      out.push(`${path} has ${incoming.length} items instead of ${shape.length}.`);
    }
    incoming.forEach((item, index) => layoutWarnings(shape[0], item, `${path}[${index}]`, out));
    return;
  }
  if (isObject(shape) && isObject(incoming)) {
    for (const key of Object.keys(shape)) {
      if (key in incoming) layoutWarnings(shape[key], incoming[key], path ? `${path}.${key}` : key, out);
    }
  }
}

/**
 * Accept the shapes a model (or a person) is likely to send:
 *   { "en": {...}, "am": {...} }   ← what the prompt asks for
 *   { "copy": { "en": ..., "am": ... } }
 *   { "content": {...} }            ← English only
 *   { ...the english doc itself... }
 */
function pickLanguages(parsed: unknown): { en?: unknown; am?: unknown; errors: string[]; warnings: string[] } {
  const warnings: string[] = [];
  if (!isObject(parsed)) {
    return { errors: ["The file is not a JSON object. Ask the model for one JSON object with `en` and `am` keys."], warnings };
  }

  let root: Record<string, unknown> = parsed;
  for (const wrapper of ["copy", "content", "site", "data", "result"]) {
    if (isObject(root[wrapper])) {
      root = root[wrapper] as Record<string, unknown>;
      warnings.push(`Unwrapped the file from its "${wrapper}" key.`);
      break;
    }
  }

  const en = root.en ?? root.english;
  const am = root.am ?? root.amharic ?? root.ar;

  if (!en && !am) {
    // Treat a bare document as English, as long as it looks like ours.
    const looksLikeDoc = Object.keys(root).some((key) => key in (template.en as object));
    if (looksLikeDoc) {
      return { en: root, errors: [], warnings: [...warnings, "No `en`/`am` wrapper found, so the file was read as English text."] };
    }
    return {
      errors: [
        "No `en` or `am` key found. The file must look like { \"en\": { … }, \"am\": { … } } — copy the prompt from the top of this page.",
      ],
      warnings,
    };
  }

  if (en && !isObject(en)) warnings.push("`en` is not an object, so it was ignored.");
  if (am && !isObject(am)) warnings.push("`am` is not an object, so it was ignored.");

  return {
    en: isObject(en) ? en : undefined,
    am: isObject(am) ? am : undefined,
    errors: [],
    warnings,
  };
}

export interface Baseline {
  en?: unknown;
  am?: unknown;
}

/**
 * @param text      the JSON the model returned
 * @param baseline  the text that is live right now, so the preview is a real
 *                  diff and not a comparison against the bundled defaults
 */
export function planImport(text: string, baseline: Baseline = {}): ImportPlan {
  const empty: ImportPlan = {
    errors: [],
    warnings: [],
    info: [],
    changes: [],
    counts: { en: 0, am: 0 },
    sections: { en: 0, am: 0 },
    expectedSections: Object.keys(template.en as object).length,
    ignoredKeys: [],
  };

  const trimmed = text.trim();
  if (!trimmed) return { ...empty, errors: ["The file is empty."] };

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    return { ...empty, errors: [`That is not valid JSON: ${err instanceof Error ? err.message : "could not parse it"}`] };
  }

  const picked = pickLanguages(parsed);
  if (picked.errors.length) return { ...empty, errors: picked.errors, warnings: picked.warnings };

  const ignored = new Set<string>();
  const warnings = [...picked.warnings];
  const info: string[] = [];
  const changes: Change[] = [];
  const counts = { en: 0, am: 0 };
  const sections = { en: 0, am: 0 };

  const en = picked.en === undefined ? undefined : normalise(template.en, picked.en, "", ignored);
  const am = picked.am === undefined ? undefined : normalise(template.am, picked.am, "", ignored);

  const liveEn = isObject(baseline.en) ? baseline.en : (template.en as object);
  const liveAm = isObject(baseline.am) ? baseline.am : (template.am as object);

  if (en !== undefined) {
    sections.en = countSections(template.en, en);
    const list: Change[] = [];
    walkChanges(liveEn, en, "", "en", list);
    counts.en = list.length;
    changes.push(...list);
    layoutWarnings(liveEn, en, "", warnings);
  }

  if (am !== undefined) {
    sections.am = countSections(template.am, am);
    const list: Change[] = [];
    walkChanges(liveAm, am, "", "am", list);
    counts.am = list.length;
    changes.push(...list);
    layoutWarnings(liveAm, am, "", warnings);
  }

  if (en === undefined && am === undefined) {
    return { ...empty, errors: ["Nothing in the file could be read as site text."], warnings };
  }

  // A file with only a handful of sections is allowed, but the owner must know
  // the rest of the site will fall back to the built-in copy.
  for (const lang of ["en", "am"] as const) {
    const provided = lang === "en" ? en : am;
    if (provided === undefined) continue;
    const missing = empty.expectedSections - sections[lang];
    if (missing > 0) {
      info.push(
        `${lang === "en" ? "English" : "Amharic"}: ${sections[lang]} of ${empty.expectedSections} sections in the file — the other ${missing} keep the built-in text.`,
      );
    }
  }

  if (!changes.length) info.push("Nothing differs from the text that is already live.");

  return {
    en,
    am,
    errors: [],
    warnings: [...new Set(warnings)].slice(0, 12),
    info,
    changes,
    counts,
    sections,
    expectedSections: empty.expectedSections,
    ignoredKeys: [...ignored].slice(0, 20),
  };
}

/** Section summary used by the "what changed" chips. */
export function changedSections(changes: Change[], lang: Lang): string[] {
  const seen = new Set<string>();
  for (const change of changes) {
    if (change.lang !== lang) continue;
    const head = change.path.split(/[.[]/)[0];
    if (head) seen.add(head);
  }
  return [...seen];
}
