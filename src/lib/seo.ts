import { ROLDLESK } from "../content/caseStudy";
import { SERVICES } from "../content/services";
import type { PageDocs } from "../content/pages";
import type { Lang } from "../i18n";
import { dict } from "../i18n";
import { withLang, type Route, type ServiceId, SERVICE_IDS } from "./routes";

/**
 * One source of truth for every page's head: titles, descriptions, canonical
 * URLs, social cards and structured data. The same data is used at build time
 * (scripts/prerender.mjs writes it into static HTML) and in the browser (so a
 * client-side navigation updates the head exactly the same way).
 */

const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {};

export const SITE = {
  origin: (env.VITE_SITE_URL || "https://firstform.pro.et").replace(/\/$/, ""),
  name: "Firstform Web Design",
  /** Shorter mark used in the interface. */
  shortName: "Firstform",
  /** The names Google may use for the site name in a result. */
  alternateName: ["Firstform", "First Form", "Firstform Ethiopia", "Firstform Web"],
  phone: "+251953850002",
  whatsapp: "https://wa.me/251953850002",
  telegram: "https://t.me/mahir_7219",
  email: "hello@firstform.pro.et",
  city: "Addis Ababa",
  country: "ET",
  languages: ["en", "am"],
  ogImage: "/og-image.png",
  logo: "/icon-512.png",
};

export interface PageSeo {
  title: string;
  description: string;
  /** Canonical path, language-free (`/services/cms`). */
  path: string;
  lang: Lang;
  keywords?: string[];
  ogType?: "website" | "article";
  /** Extra schema.org nodes for this page. */
  jsonLd?: unknown[];
  /** Keep the page out of the index (404s, admin-ish pages). */
  noindex?: boolean;
}

type TagSpec =
  | { tag: "meta"; attrs: Record<string, string> }
  | { tag: "link"; attrs: Record<string, string> }
  | { tag: "script"; attrs: Record<string, string>; text: string };

/* --------------------------------------------------------------- schema */

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE.origin}/#org`,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: `${SITE.origin}/`,
    slogan: "Websites, software and apps for Ethiopian businesses.",
    logo: `${SITE.origin}${SITE.logo}`,
    image: `${SITE.origin}${SITE.ogImage}`,
    email: SITE.email,
    telephone: SITE.phone,
    sameAs: [SITE.telegram, SITE.whatsapp],
    knowsAbout: [
      "Web design",
      "Custom software development",
      "Mobile app development",
      "Amharic-language websites",
      "Digital presence for Ethiopian businesses",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE.phone,
        contactType: "sales",
        areaServed: "ET",
        availableLanguage: ["English", "Amharic"],
      },
    ],
  };
}

export function businessNode(lang: Lang) {
  const am = lang === "am";
  return {
    "@type": "ProfessionalService",
    "@id": `${SITE.origin}/#business`,
    name: SITE.name,
    image: `${SITE.origin}${SITE.ogImage}`,
    url: `${SITE.origin}/`,
    description: am
      ? "በኢትዮጵያ ለሚገኙ ንግዶች ድረ-ገጽ፣ ብጁ ሶፍትዌርና የሞባይል አፕ የሚሠራ ስቱዲዮ — በአማርኛና በእንግሊዝኛ።"
      : "A web and software studio in Addis Ababa building fast, bilingual websites, custom software and mobile apps for businesses in Ethiopia.",
    telephone: SITE.phone,
    email: SITE.email,
    parentOrganization: { "@id": `${SITE.origin}/#org` },
    areaServed: { "@type": "Country", name: "Ethiopia" },
    address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: SITE.country },
    priceRange: "60,000 – 250,000 ETB",
    currenciesAccepted: "ETB",
    paymentAccepted: "Bank transfer, Telebirr, CBE Birr",
    knowsLanguage: ["en", "am"],
    openingHours: "Mo-Sa 08:00-19:00",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: am ? "የድረ-ገጽ እቅዶች" : "Website packages",
      itemListElement: [
        {
          "@type": "Offer",
          name: am ? "የLaunch እቅድ" : "Launch package",
          price: "60000",
          priceCurrency: "ETB",
          itemOffered: { "@type": "Service", name: am ? "አንድ ገጽ የንግድ ድረ-ገጽ" : "One-page business website" },
        },
        {
          "@type": "Offer",
          name: am ? "የBusiness እቅድ" : "Business package",
          price: "120000",
          priceCurrency: "ETB",
          itemOffered: { "@type": "Service", name: am ? "ብዙ ገጽ የንግድ ድረ-ገጽ" : "Multi-page bilingual business website" },
        },
      ],
    },
  };
}

export function websiteNode(lang: Lang) {
  return {
    "@type": "WebSite",
    "@id": `${SITE.origin}/#website`,
    url: `${SITE.origin}${withLang("/", lang)}`,
    name: SITE.name,
    alternateName: SITE.alternateName,
    inLanguage: ["en", "am"],
    publisher: { "@id": `${SITE.origin}/#org` },
  };
}

export function imageNode() {
  return {
    "@type": "ImageObject",
    "@id": `${SITE.origin}/#og-image`,
    url: `${SITE.origin}${SITE.ogImage}`,
    width: 1200,
    height: 630,
    caption: "Firstform — Websites, software and apps for Ethiopian businesses",
  };
}

export function webPageNode(lang: Lang, name: string, path: string, description: string) {
  const url = `${SITE.origin}${withLang(path, lang)}`;
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: lang === "am" ? "am" : "en",
    isPartOf: { "@id": `${SITE.origin}/#website` },
    about: { "@id": `${SITE.origin}/#business` },
    primaryImageOfPage: { "@id": `${SITE.origin}/#og-image` },
  };
}

export function servicesItemListNode(lang: Lang) {
  return {
    "@type": "ItemList",
    "@id": `${SITE.origin}${withLang("/services", lang)}#services`,
    name: lang === "am" ? "የፈርስትፎርም አገልግሎቶች" : "Firstform services",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: SERVICE_IDS.length,
    itemListElement: SERVICE_IDS.map((id, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: SERVICES[lang][id].name,
      url: `${SITE.origin}${withLang(`/services/${id}`, lang)}`,
    })),
  };
}

export function breadcrumbNode(lang: Lang, trail: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.origin}${withLang(item.path, lang)}`,
    })),
  };
}

export function faqNode(faqs: Array<{ q: string; a: string }>) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function serviceNode(lang: Lang, service: ServiceId) {
  const copy = SERVICES[lang][service];
  return {
    "@type": "Service",
    "@id": `${SITE.origin}${withLang(`/services/${service}`, lang)}#service`,
    name: copy.name,
    serviceType: copy.h1,
    description: copy.metaDescription,
    url: `${SITE.origin}${withLang(`/services/${service}`, lang)}`,
    provider: { "@id": `${SITE.origin}/#business` },
    areaServed: { "@type": "Country", name: "Ethiopia" },
    availableLanguage: ["en", "am"],
    about: copy.keywords.slice(0, 5).map((keyword) => ({ "@type": "Thing", name: keyword })),
    isRelatedTo: copy.related.map((id) => ({
      "@type": "Service",
      name: SERVICES[lang][id].name,
      url: `${SITE.origin}${withLang(`/services/${id}`, lang)}`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: copy.name,
      itemListElement: copy.includes.slice(0, 6).map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item },
      })),
    },
  };
}

/* ------------------------------------------------------------- copy per page */

interface PageCopy {
  title: string;
  description: string;
  keywords: string[];
}

const HOME: Record<Lang, PageCopy> = {
  en: {
    title: "Website Design, Custom Software & Apps in Ethiopia | Firstform",
    description:
      "Firstform builds fast, bilingual websites, custom software and mobile apps for businesses in Ethiopia. Free prototype in 24–48 hours, live in 3 days. Addis Ababa.",
    keywords: [
      "website design Ethiopia",
      "web development Addis Ababa",
      "custom software Ethiopia",
      "CMS Ethiopia",
      "school management system Ethiopia",
      "mobile app development Ethiopia",
      "free website sample Ethiopia",
    ],
  },
  am: {
    title: "ድረ-ገጽ ዲዛይን፣ ብጁ ሶፍትዌርና አፕ በኢትዮጵያ | Firstform",
    description:
      "ፈርስትፎርም ለኢትዮጵያ ንግዶች ፈጣንና በሁለት ቋንቋ የሚሠሩ ድረ-ገጾች፣ ብጁ ሶፍትዌርና የሞባይል አፖች ይሠራል። ነጻ ናሙና በ24–48 ሰዓት፣ በ3 ቀናት በመስመር ላይ። አዲስ አበባ።",
    keywords: ["ድረ-ገጽ ዲዛይን ኢትዮጵያ", "ብጁ ሶፍትዌር", "የሞባይል አፕ ልማት", "የትምህርት ቤት አስተዳደር ስርዓት"],
  },
};

const PAGES: Record<Exclude<Route["key"], "service" | "home">, Record<Lang, PageCopy>> = {
  services: {
    en: {
      title: "Services — Websites, Software, CMS & Apps | Firstform Ethiopia",
      description:
        "Five things we build for Ethiopian businesses: business websites, custom software, CMS dashboards, school management systems and mobile apps. Fixed prices, live in days.",
      keywords: ["web development services Ethiopia", "software company Addis Ababa", "website and app development Ethiopia"],
    },
    am: {
      title: "አገልግሎቶች — ድረ-ገጽ፣ ሶፍትዌር፣ CMS እና አፕ | Firstform",
      description:
        "ለኢትዮጵያ ንግዶች የምንሠራቸው አምስት ነገሮች፦ የንግድ ድረ-ገጾች፣ ብጁ ሶፍትዌር፣ CMS ዳሽቦርዶች፣ የትምህርት ቤት አስተዳደርና የሞባይል አፖች።",
      keywords: ["የድረ-ገጽ አገልግሎት", "ሶፍትዌር ልማት አዲስ አበባ"],
    },
  },
  work: {
    en: {
      title: "Our Work — Live Websites & Apps Built in Ethiopia | Firstform",
      description:
        "Real websites and apps we designed and built for Ethiopian businesses: furniture showrooms, a skate park, a language school, a furnishing store, a corporate group and Rolldesk.",
      keywords: ["web design portfolio Ethiopia", "website examples Addis Ababa", "app portfolio Ethiopia"],
    },
    am: {
      title: "ሥራዎቻችን — በኢትዮጵያ የተሠሩ ድረ-ገጾችና አፖች | Firstform",
      description:
        "ለኢትዮጵያ ንግዶች የሠራናቸው እውነተኛ ድረ-ገጾችና አፖች፦ የቤት እቃ ሱቆች፣ የስኬት ፓርክ፣ የቋንቋ ትምህርት ቤትና Rolldesk።",
      keywords: ["የድረ-ገጽ ሥራዎች", "የአፕ ሥራዎች"],
    },
  },
  "case-rolldesk": {
    en: {
      title: "Rolldesk — Skate Rental Management App | Built by Firstform",
      description:
        "Rolldesk is our mobile app for skate rental shops: board inventory, check-out, deposits, returns, overdue reminders and daily takings. Built with React Native in Addis Ababa.",
      keywords: ["skate rental app", "rental management app Ethiopia", "Rolldesk"],
    },
    am: {
      title: "Rolldesk — የስኬት ኪራይ አስተዳደር አፕ | በFirstform",
      description:
        "Rolldesk ለስኬት ኪራይ ሱቆች የሞባይል አፕ ነው፦ ክምችት፣ ኪራይ፣ ተቀማጭ፣ መመለስና የቀን ገቢ። በReact Native በአዲስ አበባ የተሠራ።",
      keywords: ["የኪራይ አፕ", "Rolldesk"],
    },
  },
  pricing: {
    en: {
      title: "Website Prices in Ethiopia — 60,000 & 120,000 ETB | Firstform",
      description:
        "Clear website pricing in Ethiopian birr: Launch from 60,000 ETB, Business from 120,000 ETB, custom software and apps quoted per project. 50% after you approve the prototype.",
      keywords: ["website price Ethiopia", "website cost Addis Ababa", "web design pricing Ethiopia"],
    },
    am: {
      title: "የድረ-ገጽ ዋጋ በኢትዮጵያ — 60,000 እና 120,000 ብር | Firstform",
      description:
        "ግልጽ የድረ-ገጽ ዋጋ በብር፦ Launch ከ60,000 ብር፣ Business ከ120,000 ብር፣ ብጁ ሶፍትዌርና አፖች በፕሮጀክት ይጠቀሳሉ። 50% ናሙናውን ካጸደቁ በኋላ።",
      keywords: ["የድረ-ገጽ ዋጋ", "የድረ-ገጽ ወጪ አዲስ አበባ"],
    },
  },
  about: {
    en: {
      title: "About Firstform — a Web & Software Studio in Addis Ababa",
      description:
        "We are a small studio in Addis Ababa building websites, custom software and mobile apps for Ethiopian businesses — in Amharic and English, with a free prototype first.",
      keywords: ["about Firstform", "software studio Addis Ababa", "web agency Ethiopia"],
    },
    am: {
      title: "ስለ ፈርስትፎርም — በአዲስ አበባ የድረ-ገጽና ሶፍትዌር ስቱዲዮ",
      description:
        "እኛ በአዲስ አበባ የምንገኝ ትንሽ ስቱዲዮ ነን፤ ለኢትዮጵያ ንግዶች ድረ-ገጽ፣ ብጁ ሶፍትዌርና የሞባይል አፕ እንሠራለን — በአማርኛና በእንግሊዝኛ፣ መጀመሪያ በነጻ ናሙና።",
      keywords: ["ስለ ፈርስትፎርም", "ሶፍትዌር ስቱዲዮ አዲስ አበባ"],
    },
  },
  faq: {
    en: {
      title: "Website & Software Questions Answered | Firstform FAQ",
      description:
        "How the free prototype works, what a website costs in Ethiopia, how fast we deliver, who owns the code, and how a school or rental system gets built. Straight answers.",
      keywords: ["website FAQ Ethiopia", "how much does a website cost Ethiopia"],
    },
    am: {
      title: "የድረ-ገጽና የሶፍትዌር ጥያቄዎች — መልሶች | Firstform",
      description:
        "ነጻ ናሙና እንዴት ይሠራል፣ ድረ-ገጽ በኢትዮጵያ ምን ያስከፍላል፣ ምን ያህል ፈጣን ነን፣ ኮዱ የማን ነው — ቀጥተኛ መልሶች።",
      keywords: ["የድረ-ገጽ ጥያቄዎች"],
    },
  },
  contact: {
    en: {
      title: "Start Your Free Website Prototype | Firstform Ethiopia",
      description:
        "Send your business name and get a working prototype of your own website in 24–48 hours. No payment, no contract. WhatsApp, Telegram or a quick form — Addis Ababa.",
      keywords: ["free website prototype Ethiopia", "contact web designer Addis Ababa"],
    },
    am: {
      title: "ነጻ የድረ-ገጽ ናሙና ይጀምሩ | Firstform",
      description:
        "የንግድዎን ስም ይላኩ፤ በ24–48 ሰዓት ውስጥ የራስዎን ድረ-ገጽ ናሙና ያገኛሉ። ክፍያ የለም፣ ውል የለም። በዋትስአፕ፣ በቴሌግራም ወይም በቅጽ።",
      keywords: ["ነጻ ድረ-ገጽ ናሙና"],
    },
  },
};

/** Build the full head description for a route. */
export function seoFor(route: Route, pages?: PageDocs): PageSeo {
  const { lang } = route;
  /** The page's own copy from the site document, when the caller has it. */
  const docs = pages;

  if (route.key === "service" && route.service) {
    const copy = docs?.[`services/${route.service}`] ?? SERVICES[lang][route.service];
    return {
      title: copy.metaTitle,
      description: copy.metaDescription,
      path: route.path,
      lang,
      keywords: copy.keywords,
      jsonLd: [
        serviceNode(lang, route.service),
        faqNode(copy.faqs),
        breadcrumbNode(lang, [
          { name: lang === "am" ? "መግቢያ" : "Home", path: "/" },
          { name: lang === "am" ? "አገልግሎቶች" : "Services", path: "/services" },
          { name: copy.name, path: route.path },
        ]),
        webPageNode(lang, copy.metaTitle, route.path, copy.metaDescription),
      ],
    };
  }

  if (route.key === "case-rolldesk") {
    const copy = docs?.["work/rolldesk"] ?? ROLDLESK[lang];
    return {
      title: copy.metaTitle,
      description: copy.metaDescription,
      path: route.path,
      lang,
      keywords: copy.keywords,
      ogType: "article",
      jsonLd: [
        {
          "@type": "MobileApplication",
          name: "Rolldesk",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Android, iOS",
          description: copy.metaDescription,
          url: `${SITE.origin}${withLang(route.path, lang)}`,
          author: { "@id": `${SITE.origin}/#org` },
        },
        faqNode(copy.faqs),
        breadcrumbNode(lang, [
          { name: lang === "am" ? "መግቢያ" : "Home", path: "/" },
          { name: lang === "am" ? "ሥራዎች" : "Work", path: "/work" },
          { name: "Rolldesk", path: route.path },
        ]),
        webPageNode(lang, copy.metaTitle, route.path, copy.metaDescription),
      ],
    };
  }

  if (route.key === "home") {
    const copy = HOME[lang];
    return {
      title: copy.title,
      description: copy.description,
      path: "/",
      lang,
      keywords: copy.keywords,
      jsonLd: [websiteNode(lang), businessNode(lang), webPageNode(lang, copy.title, "/", copy.description)],
    };
  }

  const key = route.key as Exclude<Route["key"], "service" | "home">;
  const fallback = PAGES[key][lang];
  const doc = docs?.[key as keyof PageDocs];
  const copy = {
    title: doc?.metaTitle || fallback.title,
    description: doc?.metaDescription || fallback.description,
    keywords: doc?.keywords && doc.keywords.length > 0 ? doc.keywords : fallback.keywords,
  };
  const label =
    route.key === "services" ? (lang === "am" ? "አገልግሎቶች" : "Services") : route.key === "work" ? (lang === "am" ? "ሥራዎች" : "Work") : "";
  const jsonLd: unknown[] = [
    breadcrumbNode(lang, [
      { name: lang === "am" ? "መግቢያ" : "Home", path: "/" },
      { name: label || copy.title.split(" — ")[0], path: route.path },
    ]),
  ];
  // The services hub is the cluster's pillar: it lists every spoke.
  if (route.key === "services") jsonLd.push(servicesItemListNode(lang));
  // The FAQ page is a passage-optimization engine: short, self-contained answers.
  if (route.key === "faq") jsonLd.push(faqNode(dict[lang].faq.items));
  jsonLd.push(webPageNode(lang, copy.title, route.path, copy.description));
  return {
    title: copy.title,
    description: copy.description,
    path: route.path,
    lang,
    keywords: copy.keywords,
    jsonLd,
  };
}

/* ------------------------------------------------------------ head writers */

export function notFoundSeo(lang: Lang): PageSeo {
  return {
    title: lang === "am" ? "ገጹ አልተገኘም | Firstform" : "Page not found | Firstform",
    description:
      lang === "am" ? "ይህ ገጽ አልተገኘም። ተመልሰው ከመግቢያው ይጀምሩ።" : "That page does not exist. Head back to the home page or the services list.",
    path: "/",
    lang,
    noindex: true,
  };
}

export function canonical(seo: PageSeo): string {
  return `${SITE.origin}${withLang(seo.path, seo.lang)}`;
}

export function seoTags(seo: PageSeo): TagSpec[] {
  const url = canonical(seo);
  const image = `${SITE.origin}${SITE.ogImage}`;
  const tags: TagSpec[] = [
    { tag: "meta", attrs: { name: "description", content: seo.description } },
    {
      tag: "meta",
      attrs: {
        name: "robots",
        content: seo.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1",
      },
    },
    { tag: "link", attrs: { rel: "canonical", href: url } },
    { tag: "link", attrs: { rel: "alternate", hreflang: "en", href: `${SITE.origin}${withLang(seo.path, "en")}` } },
    { tag: "link", attrs: { rel: "alternate", hreflang: "am", href: `${SITE.origin}${withLang(seo.path, "am")}` } },
    { tag: "link", attrs: { rel: "alternate", hreflang: "x-default", href: `${SITE.origin}${withLang(seo.path, "en")}` } },
    { tag: "meta", attrs: { property: "og:type", content: seo.ogType ?? "website" } },
    { tag: "meta", attrs: { property: "og:site_name", content: SITE.name } },
    { tag: "meta", attrs: { name: "application-name", content: SITE.name } },
    { tag: "meta", attrs: { property: "og:url", content: url } },
    { tag: "meta", attrs: { property: "og:title", content: seo.title } },
    { tag: "meta", attrs: { property: "og:description", content: seo.description } },
    { tag: "meta", attrs: { property: "og:image", content: image } },
    { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
    { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
    { tag: "meta", attrs: { property: "og:image:alt", content: "Firstform — Websites, software and apps for Ethiopian businesses" } },
    { tag: "meta", attrs: { property: "og:locale", content: seo.lang === "am" ? "am_ET" : "en_US" } },
    { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
    { tag: "meta", attrs: { name: "twitter:title", content: seo.title } },
    { tag: "meta", attrs: { name: "twitter:description", content: seo.description } },
    { tag: "meta", attrs: { name: "twitter:image", content: image } },
    { tag: "meta", attrs: { name: "twitter:image:alt", content: "Firstform — Websites, software and apps for Ethiopian businesses" } },
  ];
  if (seo.keywords?.length) {
    tags.push({ tag: "meta", attrs: { name: "keywords", content: seo.keywords.join(", ") } });
  }

  const graph = seo.noindex ? [] : [organizationNode(), imageNode(), ...(seo.jsonLd ?? [])];
  if (graph.length) {
    tags.push({
      tag: "script",
      attrs: { type: "application/ld+json", "data-ff-seo": "jsonld" },
      text: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 0),
    });
  }
  return tags;
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

/** Static HTML for the head — used by the prerender step. */
export function renderHead(seo: PageSeo): string {
  const lines = [`<title>${escapeAttr(seo.title).replace(/&amp;/g, "&")}</title>`];
  for (const spec of seoTags(seo)) {
    const attrs = Object.entries(spec.attrs)
      .map(([key, value]) => `${key}="${escapeAttr(value)}"`)
      .join(" ");
    if (spec.tag === "script") lines.push(`<script ${attrs}>${spec.text}</script>`);
    else lines.push(`<${spec.tag} ${attrs} data-ff-seo="1" />`);
  }
  return lines.join("\n    ");
}

/** Update the live document head after a client-side navigation. */
export function applySeo(seo: PageSeo): void {
  if (typeof document === "undefined") return;
  document.title = seo.title;
  document.documentElement.lang = seo.lang;
  document.querySelectorAll("[data-ff-seo]").forEach((element) => element.remove());

  for (const spec of seoTags(seo)) {
    const element = document.createElement(spec.tag);
    for (const [key, value] of Object.entries(spec.attrs)) element.setAttribute(key, value);
    if (spec.tag === "script") element.textContent = spec.text;
    document.head.appendChild(element);
  }
}
