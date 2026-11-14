import type { Lang } from "../i18n";

/**
 * The public route map. One entry per real URL, so the sitemap, the prerender
 * step, the navigation and the tests all read from the same source of truth.
 */

export type ServiceId =
  | "business-websites"
  | "ecommerce-websites"
  | "booking-systems"
  | "custom-software"
  | "cms"
  | "school-management-system"
  | "mobile-apps";

export const SERVICE_IDS: ServiceId[] = [
  "business-websites",
  "ecommerce-websites",
  "booking-systems",
  "custom-software",
  "cms",
  "school-management-system",
  "mobile-apps",
];

export type RouteKey =
  | "home"
  | "services"
  | "service"
  | "work"
  | "case-rolldesk"
  | "pricing"
  | "about"
  | "faq"
  | "contact";

export interface Route {
  key: RouteKey;
  /** Canonical, language-free path. `/` for the home page. */
  path: string;
  lang: Lang;
  service?: ServiceId;
}

/** Every path that gets a prerendered page (English; the Amharic mirror is derived). */
export const ROUTES: string[] = [
  "/",
  "/services",
  "/services/business-websites",
  "/services/ecommerce-websites",
  "/services/booking-systems",
  "/services/custom-software",
  "/services/cms",
  "/services/school-management-system",
  "/services/mobile-apps",
  "/work",
  "/work/rolldesk",
  "/pricing",
  "/about",
  "/faq",
  "/contact",
];

export const AM_PREFIX = "/am";

/** Strip the language prefix, trailing slash and query from a pathname. */
export function normalizePath(pathname: string): string {
  const clean = pathname.split("?")[0].split("#")[0];
  const stripped = clean.replace(/\/+$/, "");
  return stripped === "" ? "/" : stripped;
}

export function pathLang(pathname: string): { lang: Lang; path: string } {
  const path = normalizePath(pathname);
  if (path === AM_PREFIX) return { lang: "am", path: "/" };
  if (path.startsWith(`${AM_PREFIX}/`)) return { lang: "am", path: path.slice(AM_PREFIX.length) };
  return { lang: "en", path };
}

/** Add the language prefix to a canonical path. */
export function withLang(path: string, lang: Lang): string {
  if (lang === "en") return path;
  return path === "/" ? AM_PREFIX : `${AM_PREFIX}${path}`;
}

const STATIC: Record<string, RouteKey> = {
  "/": "home",
  "/services": "services",
  "/work": "work",
  "/work/rolldesk": "case-rolldesk",
  "/pricing": "pricing",
  "/about": "about",
  "/faq": "faq",
  "/contact": "contact",
};

/** Resolve a pathname to a route, or null when the page does not exist. */
export function matchRoute(pathname: string): Route | null {
  const { lang, path } = pathLang(pathname);
  const key = STATIC[path];
  if (key) return { key, path, lang };

  const service = path.match(/^\/services\/([a-z-]+)$/)?.[1] as ServiceId | undefined;
  if (service && SERVICE_IDS.includes(service)) {
    return { key: "service", path: `/services/${service}`, lang, service };
  }
  return null;
}

/** Language switcher target: the same page, other language. */
export function otherLangPath(pathname: string, lang: Lang): string {
  const route = matchRoute(pathname);
  return withLang(route?.path ?? "/", lang);
}
