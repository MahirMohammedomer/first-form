import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dict, type Dict, type Lang } from "../i18n";
import { supabaseConfigured } from "../lib/env";
import { db } from "../lib/db";
import {
  DEFAULT_CONFIG,
  DEFAULT_IMAGES,
  defaultFaqs,
  defaultPackages,
  defaultProjects,
  mergeConfig,
  mergeDoc,
  type Faq,
  type Package,
  type Project,
  type SiteConfig,
  type SiteImage,
} from "../lib/cms";

export interface CmsSeed {
  docs?: Partial<Record<Lang, unknown>>;
  config?: unknown;
  images?: SiteImage[];
  projects?: Project[];
  packages?: Package[];
  faqs?: Faq[];
}

interface CmsValue {
  /** true once the first fetch (or the offline fallback) has settled */
  ready: boolean;
  /** last database error, if any — the site keeps rendering the bundled copy */
  error: string | null;
  /** true when the backend answered and the content came from it */
  live: boolean;
  /** merged copy per language: database document over `src/i18n.ts` defaults */
  doc: Record<Lang, Dict>;
  /** raw documents exactly as stored (used by the editor to show what's custom) */
  raw: Record<Lang, unknown>;
  config: SiteConfig;
  images: Record<string, SiteImage>;
  projects: Project[];
  packages: Package[];
  faqs: Faq[];
  refresh: () => Promise<void>;
}

const Ctx = createContext<CmsValue | null>(null);

const fallbackImages = (): Record<string, SiteImage> =>
  Object.fromEntries(DEFAULT_IMAGES.map((image) => [image.key, image]));

const fallbackDoc = (): Record<Lang, Dict> => ({ en: dict.en, am: dict.am });

/**
 * `preload` lets a host (or a test) hand the provider database-shaped data and
 * skip the network fetch entirely.
 */
export function CMSProvider({ children, preload }: { children: ReactNode; preload?: CmsSeed }) {
  const seeded = Boolean(preload);
  const [ready, setReady] = useState(Boolean(preload) || !supabaseConfigured);
  const [error, setError] = useState<string | null>(null);
  const [live, setLive] = useState(Boolean(preload));
  const [docs, setDocs] = useState<Record<Lang, Dict>>(() =>
    preload?.docs ? { en: mergeDoc(dict.en, preload.docs.en), am: mergeDoc(dict.am, preload.docs.am) } : fallbackDoc(),
  );
  const [raw, setRaw] = useState<Record<Lang, unknown>>({ en: preload?.docs?.en ?? {}, am: preload?.docs?.am ?? {} });
  const [config, setConfig] = useState<SiteConfig>(() => (preload?.config ? mergeConfig(DEFAULT_CONFIG, preload.config) : DEFAULT_CONFIG));
  const [images, setImages] = useState<Record<string, SiteImage>>(() => {
    if (!preload?.images?.length) return fallbackImages();
    const next = fallbackImages();
    for (const row of preload.images) next[row.key] = { ...next[row.key], ...row };
    return next;
  });
  const [projects, setProjects] = useState<Project[]>(() => preload?.projects?.length ? preload.projects : defaultProjects());
  const [packages, setPackages] = useState<Package[]>(() => preload?.packages?.length ? preload.packages : defaultPackages());
  const [faqs, setFaqs] = useState<Faq[]>(() => preload?.faqs?.length ? preload.faqs : defaultFaqs());

  const refresh = useCallback(async () => {
    const supabase = await db();
    if (!supabase) {
      setReady(true);
      return;
    }

    try {
      const [docRows, configRow, imageRows, projectRows, packageRows, faqRows] = await Promise.all([
        supabase.from("site_docs").select("lang, doc"),
        supabase.from("site_config").select("config").eq("id", 1).maybeSingle(),
        supabase.from("site_images").select("key, url, alt_en, alt_am, kind"),
        supabase.from("projects").select("*").order("sort_order", { ascending: true }),
        supabase.from("packages").select("*").order("sort_order", { ascending: true }),
        supabase.from("faqs").select("*").order("sort_order", { ascending: true }),
      ]);

      const firstError =
        docRows.error?.message ||
        configRow.error?.message ||
        imageRows.error?.message ||
        projectRows.error?.message ||
        packageRows.error?.message ||
        faqRows.error?.message ||
        null;

      if (firstError) {
        setError(firstError);
      } else {
        setError(null);
        setLive(true);
      }

      // ---- copy --------------------------------------------------------
      const stored: Record<string, unknown> = {};
      for (const row of (docRows.data ?? []) as Array<{ lang: string; doc: unknown }>) {
        if (row.lang === "en" || row.lang === "am") stored[row.lang] = row.doc ?? {};
      }
      setRaw({ en: stored.en ?? {}, am: stored.am ?? {} });
      setDocs({
        en: mergeDoc(dict.en, stored.en),
        am: mergeDoc(dict.am, stored.am),
      });

      // ---- config & images ---------------------------------------------
      if (configRow.data) setConfig(mergeConfig(DEFAULT_CONFIG, configRow.data.config));

      if (imageRows.data && imageRows.data.length) {
        const next = fallbackImages();
        for (const row of imageRows.data as SiteImage[]) next[row.key] = { ...next[row.key], ...row };
        setImages(next);
      }

      // ---- records -----------------------------------------------------
      if (projectRows.data && projectRows.data.length) setProjects(projectRows.data as Project[]);
      if (packageRows.data && packageRows.data.length) setPackages(packageRows.data as Package[]);
      if (faqRows.data && faqRows.data.length) setFaqs(faqRows.data as Faq[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reach the content database");
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (seeded) return;
    void refresh();
  }, [refresh, seeded]);

  const value = useMemo<CmsValue>(
    () => ({
      ready,
      error,
      live,
      doc: docs,
      raw,
      config,
      images,
      projects,
      packages,
      faqs,
      refresh,
    }),
    [ready, error, live, docs, raw, config, images, projects, packages, faqs, refresh],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCMS(): CmsValue {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCMS must be used inside <CMSProvider>");
  return ctx;
}
