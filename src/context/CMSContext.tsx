import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "../lib/supabase";

interface ContentItem {
  key: string;
  lang: string;
  value: string;
  group_label: string;
  field_type: string;
  sort_order: number;
}

interface Project {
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

interface Package {
  id: string;
  slug: string;
  name_en: string;
  name_am: string;
  price_etb: number | null;
  price_note_en: string;
  price_note_am: string;
  summary_en: string;
  summary_am: string;
  features: any;
  featured: boolean;
  visible: boolean;
  sort_order: number;
}

interface FAQ {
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
  city: string;
  address_en: string;
  address_am: string;
  renewal_note_en: string;
  renewal_note_am: string;
  payment_terms_en: string;
  payment_terms_am: string;
  announcement_en: string;
  announcement_am: string;
  theme: any;
  layout: any;
  numbers: any;
  links: any;
  copy: any;
}

interface CMSCtx {
  content: ContentItem[];
  projects: Project[];
  packages: Package[];
  faqs: FAQ[];
  settings: SiteSettings | null;
  loading: boolean;
  error: string | null;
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

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        const [lang] = [
          typeof window !== "undefined"
            ? (window.localStorage.getItem("firstform-lang") as "en" | "am") ||
              (window.navigator.language?.toLowerCase().startsWith("am")
                ? "am"
                : "en")
            : "en",
        ];

        const [
          contentRes,
          projectsRes,
          packagesRes,
          faqsRes,
          settingsRes,
        ] = await Promise.all([
          supabase
            .from("site_content")
            .select("*")
            .eq("lang", lang)
            .order("sort_order", { ascending: true }),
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
          supabase.from("faqs").select("*").eq("visible", true).order("sort_order", { ascending: true }),
          supabase.from("site_settings").select("*").eq("id", 1).single(),
        ]);

        if (!cancelled) {
          setContent(contentRes.data || []);
          setProjects(projectsRes.data || []);
          setPackages(packagesRes.data || []);
          setFaqs(faqsRes.data || []);
          setSettings(settingsRes.data || null);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load CMS content");
          console.error("CMS load error", err);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<CMSCtx>(
    () => ({ content, projects, packages, faqs, settings, loading, error }),
    [content, projects, packages, faqs, settings, loading, error],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCMS() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCMS must be used within CMSProvider");
  return ctx;
}
