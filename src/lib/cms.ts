import { dict, PROJECTS, type Lang } from "../i18n";
import { DEFAULT_CONTACT, type ContactInfo } from "./links";

/* ------------------------------------------------------------------ types */

export interface Project {
  id: string;
  name_en: string;
  name_am: string;
  category_en: string;
  category_am: string;
  description_en: string;
  description_am: string;
  tags_en: string[];
  tags_am: string[];
  url: string;
  image_url: string;
  accent: string;
  featured: boolean;
  visible: boolean;
  sort_order: number;
}

export interface Package {
  id: string;
  name_en: string;
  name_am: string;
  amount: number | null;
  price_en: string;
  price_am: string;
  currency_en: string;
  currency_am: string;
  description_en: string;
  description_am: string;
  cta_en: string;
  cta_am: string;
  features_en: string[];
  features_am: string[];
  featured: boolean;
  visible: boolean;
  sort_order: number;
}

export interface Faq {
  id: string;
  question_en: string;
  question_am: string;
  answer_en: string;
  answer_am: string;
  visible: boolean;
  sort_order: number;
}

export interface SiteImage {
  key: string;
  url: string;
  alt_en: string;
  alt_am: string;
  /** Uploaded media can be a still image or a short video. */
  kind?: "image" | "video";
}

/** The eight feature-card slots the owner can override from the dashboard. */
export const FEATURE_SLOTS = [
  { key: "feature-1", title: "Feature 1 · A design made for you" },
  { key: "feature-2", title: "Feature 2 · Built for phones first" },
  { key: "feature-3", title: "Feature 3 · One-tap WhatsApp & Telegram" },
  { key: "feature-4", title: "Feature 4 · Found on Google" },
  { key: "feature-5", title: "Feature 5 · Amharic + English" },
  { key: "feature-6", title: "Feature 6 · Fast, even on slow internet" },
  { key: "feature-7", title: "Feature 7 · We handle the setup" },
  { key: "feature-8", title: "Feature 8 · Easy to update" },
] as const;

/**
 * The picture at the top of an inner page. Empty means "use the screen drawn in
 * code for that page"; an upload wins, exactly like the feature cards.
 */
export const PAGE_SLOTS = [
  { key: "page-business-websites", title: "Service · Business websites" },
  { key: "page-ecommerce-websites", title: "Service · E-commerce" },
  { key: "page-booking-systems", title: "Service · Booking systems" },
  { key: "page-custom-software", title: "Service · Custom software" },
  { key: "page-cms", title: "Service · CMS" },
  { key: "page-school-management-system", title: "Service · School management" },
  { key: "page-rolldesk", title: "Case study · Rolldesk" },
] as const;

export interface Review {
  id: string;
  name: string;
  business: string;
  rating: number;
  body: string;
  lang: string;
  status: "pending" | "approved" | "rejected";
  admin_note: string;
  approved_at: string | null;
  created_at: string;
}

export interface Inquiry {
  id: string;
  name: string;
  business: string;
  business_type: string;
  existing_site: string;
  contact_method: string;
  contact_value: string;
  package_slug: string | null;
  city: string;
  message: string;
  lang: string;
  status: "new" | "read" | "replied" | "archived";
  admin_note: string;
  source: string;
  user_agent: string | null;
  created_at: string;
}

export interface SiteConfig {
  contact: ContactInfo;
  offer: { enabled: boolean };
  reviews: { enabled: boolean };
  sections: Record<string, boolean>;
  seo: { canonical: string; ogImage: string };
}

/* --------------------------------------------------------------- defaults */

export const SECTION_KEYS = [
  "showcase",
  "features",
  "process",
  "trust",
  "reviews",
  "pricing",
  "compare",
  "why",
  "faq",
  "prototype",
  "cta",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const DEFAULT_CONFIG: SiteConfig = {
  contact: { ...DEFAULT_CONTACT },
  offer: { enabled: true },
  reviews: { enabled: true },
  sections: Object.fromEntries(SECTION_KEYS.map((k) => [k, true])),
  seo: { canonical: "https://firstform.et/", ogImage: "/og-image.png" },
};

export const DEFAULT_IMAGES: SiteImage[] = [
  // Empty = the artwork built into the redesigned site (the sky band and the
  // night-navy footer). Anything the owner uploads replaces it.
  { key: "hero", url: "", alt_en: dict.en.images.heroAlt, alt_am: dict.am.images.heroAlt },
  { key: "footer", url: "", alt_en: "", alt_am: "" },
  { key: "logo", url: "", alt_en: dict.en.images.logoAlt, alt_am: dict.am.images.logoAlt },
  { key: "favicon", url: "/favicon.svg", alt_en: "", alt_am: "" },
  ...FEATURE_SLOTS.map((slot) => ({ key: slot.key, url: "", alt_en: "", alt_am: "", kind: "image" as const })),
  ...PAGE_SLOTS.map((slot) => ({ key: slot.key, url: "", alt_en: "", alt_am: "", kind: "image" as const })),
];

/** Rows the site editor offers for the logo slot, so the owner knows the sizes. */
export const IMAGE_HINTS: Record<string, string> = {
  hero: "Leave empty for the built-in sky-band hero. Upload a PNG or WebP to replace it (≈2880×1920).",
  footer: "Leave empty for the built-in night-sky footer. Upload a wide JPG to wash behind it (≈2000×900).",
  logo: "Optional. When empty the built-in Firstform mark is used. Upload a wide SVG or PNG.",
  favicon: "Browser tab icon (SVG or 256×256 PNG).",
};

/** Gradient presets offered for project cards (the value is a Tailwind class list). */
export const ACCENT_PRESETS = [
  { id: "amber", classes: "from-amber-100 via-orange-50 to-white" },
  { id: "stone", classes: "from-stone-200 via-stone-100 to-white" },
  { id: "violet", classes: "from-fuchsia-100 via-violet-50 to-white" },
  { id: "sky", classes: "from-sky-100 via-blue-50 to-white" },
  { id: "indigo", classes: "from-indigo-100 via-sky-50 to-white" },
  { id: "yellow", classes: "from-yellow-100 via-amber-50 to-white" },
  { id: "emerald", classes: "from-emerald-100 via-teal-50 to-white" },
  { id: "ink", classes: "from-ink-100 via-ink-50 to-white" },
] as const;

/* ---------------------------------------------------------------- merging */

function isBlankItem(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") {
    const entries = Object.values(value as Record<string, unknown>);
    return entries.length === 0 || entries.every((v) => isBlankItem(v));
  }
  return false;
}

/**
 * Layer the database document over the bundled copy.
 *
 * - objects merge key by key, so a half-filled document can never blank a page
 * - arrays replace wholesale (the editor always writes whole arrays); blank
 *   entries are dropped so an empty card disappears instead of rendering gaps
 * - scalars replace only when the type matches
 */
export function mergeDoc<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) return base;

  if (Array.isArray(base)) {
    if (!Array.isArray(override)) return base;
    return override.filter((item) => !isBlankItem(item)) as unknown as T;
  }

  if (typeof base === "object" && base !== null) {
    if (typeof override !== "object" || override === null || Array.isArray(override)) return base;
    const source = base as Record<string, unknown>;
    const next: Record<string, unknown> = { ...source };
    for (const [key, value] of Object.entries(override as Record<string, unknown>)) {
      next[key] = key in source ? mergeDoc(source[key], value) : value;
    }
    return next as T;
  }

  if (typeof override === typeof base) return override as T;
  return base;
}

export function mergeConfig(base: SiteConfig, override: unknown): SiteConfig {
  const merged = mergeDoc(base, override) as SiteConfig;
  // contact is a nested object of strings: make sure nothing arrives empty
  const contact = { ...DEFAULT_CONTACT, ...(merged.contact ?? {}) };
  return {
    ...merged,
    contact,
    offer: { ...base.offer, ...(merged.offer ?? {}) },
    reviews: { ...base.reviews, ...(merged.reviews ?? {}) },
    sections: { ...base.sections, ...(merged.sections ?? {}) },
    seo: { ...base.seo, ...(merged.seo ?? {}) },
  };
}

export function sectionOn(config: SiteConfig, key: SectionKey): boolean {
  return config.sections?.[key] !== false;
}

/* -------------------------------------------------- bundled record defaults */

/** Projects built from the bundled copy, used before/without the database. */
export function defaultProjects(): Project[] {
  return PROJECTS.map((meta, index) => {
    const en = dict.en.showcase.projects[index];
    const am = dict.am.showcase.projects[index];
    return {
      id: meta.id,
      name_en: meta.name,
      name_am: meta.name,
      category_en: en?.category ?? "",
      category_am: am?.category ?? "",
      description_en: en?.desc ?? "",
      description_am: am?.desc ?? "",
      tags_en: en?.tags ?? [],
      tags_am: am?.tags ?? [],
      url: meta.url,
      image_url: "",
      accent: meta.accent,
      featured: index === Math.floor((PROJECTS.length - 1) / 2),
      visible: true,
      sort_order: index,
    };
  });
}

export function defaultPackages(): Package[] {
  return dict.en.pricing.plans.map((plan, index) => {
    const am = dict.am.pricing.plans[index];
    return {
      id: plan.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
      name_en: plan.name,
      name_am: am?.name ?? plan.name,
      amount: plan.amount ?? null,
      price_en: plan.price ?? "",
      price_am: am?.price ?? plan.price ?? "",
      currency_en: plan.currency ?? "ETB",
      currency_am: am?.currency ?? plan.currency ?? "",
      description_en: plan.desc ?? "",
      description_am: am?.desc ?? "",
      cta_en: plan.cta ?? "",
      cta_am: am?.cta ?? "",
      features_en: plan.features ?? [],
      features_am: am?.features ?? [],
      featured: index === 0,
      visible: true,
      sort_order: index,
    };
  });
}

/** Stable, valid UUIDs so the bundled fallbacks can be edited and saved as-is. */
const FAQ_UUID = (index: number) => `00000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`;

export function defaultFaqs(): Faq[] {
  return dict.en.faq.items.map((item, index) => ({
    id: FAQ_UUID(index),
    question_en: item.q,
    question_am: dict.am.faq.items[index]?.q ?? item.q,
    answer_en: item.a,
    answer_am: dict.am.faq.items[index]?.a ?? item.a,
    visible: true,
    sort_order: index,
  }));
}

/* --------------------------------------------------------------- helpers */

export function localized(row: object, field: string, lang: Lang): string {
  const record = row as Record<string, unknown>;
  const value = record[`${field}_${lang}`];
  if (typeof value === "string" && value.trim()) return value;
  const fallback = record[`${field}_en`];
  return typeof fallback === "string" ? fallback : "";
}

export function localizedList(row: object, field: string, lang: Lang): string[] {
  const record = row as Record<string, unknown>;
  const value = record[`${field}_${lang}`];
  if (Array.isArray(value) && value.length) return value as string[];
  const fallback = record[`${field}_en`];
  return Array.isArray(fallback) ? (fallback as string[]) : [];
}

export function imageUrl(images: Record<string, SiteImage>, key: string, fallback = ""): string {
  return images[key]?.url?.trim() || fallback;
}

export const fmtETB = (n: number) => (n % 1000 === 0 ? `${n / 1000}k` : n.toLocaleString("en-US"));
