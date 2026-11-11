import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dict, type Dict, type Lang } from "../i18n";
import { useCMS } from "./CMSContext";

interface LangCtx {
  lang: Lang;
  /** Merged copy: database document over the bundled defaults. */
  t: Dict;
  /** The bundled copy for the active language, for "reset to default". */
  defaults: Dict;
  setLang: (l: Lang) => void;
  toggle: () => void;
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

/** Keep the document head in sync with the editable SEO copy. */
function applyMeta(title: string, description: string) {
  if (typeof document === "undefined") return;
  if (title) document.title = title;
  const set = (selector: string, attr: string, value: string) => {
    if (!value) return;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      const [key, val] = selector.replace(/^meta\[|\]$/g, "").split("=");
      el.setAttribute(key, val.replace(/["']/g, ""));
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  };
  set('meta[name="description"]', "content", description);
  set('meta[property="og:title"]', "content", title);
  set('meta[property="og:description"]', "content", description);
  set('meta[name="twitter:title"]', "content", title);
  set('meta[name="twitter:description"]', "content", description);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { doc, images } = useCMS();
  const [lang, setLangState] = useState<Lang>(detectInitial);

  const t = doc[lang] ?? dict[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
    applyMeta(t.meta?.title ?? "", t.meta?.description ?? "");
  }, [lang, t.meta?.title, t.meta?.description]);

  // Editable favicon
  useEffect(() => {
    const href = images.favicon?.url;
    if (!href) return;
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = href;
  }, [images.favicon?.url]);

  const value = useMemo<LangCtx>(
    () => ({
      lang,
      t,
      defaults: dict[lang],
      setLang: setLangState,
      toggle: () => setLangState((l) => (l === "en" ? "am" : "en")),
    }),
    [lang, t],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
