import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dict, type Dict, type Lang } from "../i18n";
import { useCMS, type ContentItem } from "./CMSContext";

interface LangCtx {
  lang: Lang;
  t: Dict;
  setLang: (l: Lang) => void;
  toggle: () => void;
  refreshContent: () => Promise<void>;
}

const Ctx = createContext<LangCtx | null>(null);

const STORAGE_KEY = "firstform-lang";

function detectInitial(): Lang {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "en" || stored === "am") return stored;
  const nav = window.navigator.language?.toLowerCase() ?? "";
  return nav.startsWith("am") ? "am" : "en";
}

type Plain = Record<string, unknown>;

const isPlain = (v: unknown): v is Plain =>
  !!v && typeof v === "object" && !Array.isArray(v);

/** Write `value` at a dotted path such as `hero.title1`, only where the dictionary already has that slot. */
function assign(root: Plain, path: string, value: unknown) {
  const parts = path.split(".");
  let cur: unknown = root;
  for (let i = 0; i < parts.length - 1; i += 1) {
    if (!isPlain(cur)) return;
    cur = cur[parts[i]];
  }
  if (!isPlain(cur)) return;
  const leaf = parts[parts.length - 1];
  if (!(leaf in cur)) return;
  cur[leaf] = value;
}

/**
 * Layer the Supabase `site_content` rows over the bundled dictionary.
 * Text rows are skipped when blank and JSON rows are skipped when empty, so a
 * half-seeded CMS can never wipe a section that is live from i18n.
 */
export function applyContent(base: Dict, rows: ContentItem[], lang: Lang): Dict {
  if (!rows.length) return base;
  const out = structuredClone(base) as unknown as Plain;

  for (const row of rows) {
    if (row.lang !== lang) continue;
    if (row.field_type === "json") {
      let parsed: unknown;
      try {
        parsed = JSON.parse(row.value);
      } catch {
        continue;
      }
      if (parsed === null || parsed === undefined) continue;
      if (Array.isArray(parsed) && parsed.length === 0) continue;
      assign(out, row.key, parsed);
    } else {
      if (!row.value.trim()) continue;
      assign(out, row.key, row.value);
    }
  }

  return out as unknown as Dict;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitial);
  const { content, refresh } = useCMS();

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.title =
      lang === "am"
        ? "ፈርስትፎርም — ለኢትዮጵያ ንግዶች ድረ-ገጾች | ነጻ ናሙና፣ በ3 ቀናት"
        : "Firstform — Websites for Ethiopian Businesses | Free Prototype, 3-Day Delivery";
  }, [lang]);

  const t = useMemo(() => applyContent(dict[lang], content, lang), [lang, content]);

  const value = useMemo<LangCtx>(
    () => ({
      lang,
      t,
      setLang: setLangState,
      toggle: () => setLangState((l) => (l === "en" ? "am" : "en")),
      refreshContent: refresh,
    }),
    [lang, t, refresh],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
