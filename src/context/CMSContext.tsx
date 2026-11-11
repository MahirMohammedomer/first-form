import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "../lib/supabase";

export interface ContentItem {
  key: string;
  lang: string;
  value: string;
  group_label: string;
  field_type: string;
  sort_order: number;
}

export interface Project {
  id: string;
  title: string;
  category_en: string;
  category_am: string;
  description_en: string;
  description_am: string;
  url: string;
  image_url: string | null;
  palette: string;
  accent: string;
  featured: boolean;
  visible: boolean;
  sort_order: number;
}

export interface Package {
  id: string;
  slug: string;
  name_en: string;
  name_am: string;
  price_etb: number | null;
  price_note_en: string;
  price_note_am: string;
  summary_en: string;
  summary_am: string;
  features: Record<string, string[]> | string[] | null;
  featured: boolean;
  visible: boolean;
  sort_order: number;
}

export interface FAQ {
  id: string;
  question_en: string;
  question_am: string;
  answer_en: string;
  answer_am: string;
  visible: boolean;
  sort_order: number;
}

interface SiteSettings {
  id: number;
  brand: string;
  tagline_en: string;
  tagline_am: string;
  email: string;
  phone: string;
  whatsapp: string;
  telegram: string;
  [key: string]: unknown;
}

interface CMSCtx {
  /** Every published copy row, for both languages. */
  content: ContentItem[];
  projects: Project[];
  packages: Package[];
  faqs: FAQ[];
  settings: SiteSettings | null;
  loading: boolean;
  error: string | null;
  /** Re-read everything from Supabase (used after admin edits). */
  refresh: () => Promise<void>;
}

const Ctx = createContext<CMSCtx | null>(null);

export function CMSProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [packages, setPackages] = useState<Package[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const [contentRes, projectsRes, packagesRes, faqsRes, settingsRes] =
        await Promise.all([
          supabase.from("site_content").select("*").order("sort_order", { ascending: true }),
          supabase
            .from("projects")
            .select("*")
            .eq("visible", true)
            .order("sort_order", { ascending: true }),
          supabase
            .from("packages")
            .select("*")
            .eq("visible", true)
            .order("sort_order", { ascending: true }),
          supabase
            .from("faqs")
            .select("*")
            .eq("visible", true)
            .order("sort_order", { ascending: true }),
          supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
        ]);

      const firstError =
        contentRes.error || projectsRes.error || packagesRes.error || faqsRes.error;

      // A failed read must never blank the site: the i18n dictionary stays as
      // the fallback for every section.
      if (!firstError) {
        setContent((contentRes.data as ContentItem[]) || []);
        setProjects((projectsRes.data as Project[]) || []);
        setPackages((packagesRes.data as Package[]) || []);
        setFaqs((faqsRes.data as FAQ[]) || []);
      }
      setSettings((settingsRes.data as SiteSettings) || null);
      setError(firstError ? firstError.message : null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load CMS content");
      console.error("CMS load error", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const value = useMemo<CMSCtx>(
    () => ({ content, projects, packages, faqs, settings, loading, error, refresh: load }),
    [content, projects, packages, faqs, settings, loading, error, load],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCMS() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCMS must be used within CMSProvider");
  return ctx;
}
