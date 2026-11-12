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

export function LanguageProvider({ children, initialLang }: { children: ReactNode; initialLang?: Lang }) {
  const { doc, images } = useCMS();
  const [lang, setLangState] = useState<Lang>(() => initialLang ?? detectInitial());

  const t = doc[lang] ?? dict[lang];

  // The URL decides the language of a page (`/am/...`); the toggle changes both.
  useEffect(() => {
    if (initialLang && initialLang !== lang) setLangState(initialLang);
  }, [initialLang, lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* private mode */
    }
  }, [lang]);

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
