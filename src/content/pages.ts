import type { Lang } from "../i18n";
import type { ServiceId } from "../lib/routes";
import { SERVICES, type ServiceCopy } from "./services";
import { ROLDLESK, type CaseStudy } from "./caseStudy";

/**
 * The copy for every page that is not the home page.
 *
 * It lives here as the default, in both languages, and travels into the site
 * document (`t.pages`). The dashboard edits the document, so the owner can
 * rewrite a service page, the About page or the Rolldesk case study without a
 * deploy — and the JSON import can rewrite all of them in one file.
 *
 * The shapes differ per kind of page (a service page has highlights and FAQs, a
 * plain page has a heading and a checklist), so `PageDocs` is a map from page
 * key to that page's shape rather than one lowest-common-denominator object.
 */

/* ------------------------------------------------------------------ shapes */

/** A plain marketing page: hero, one or two sections, an optional checklist. */
export interface SimplePageDoc {
  eyebrow: string;
  title: string;
  intro: string;
  /** A second heading in the body. */
  heading?: string;
  headingBody?: string;
  /** Checklist, steps or short bullets under that heading. */
  items?: string[];
  /** A third heading, when the page has two body sections. */
  subheading?: string;
  /** Label / value pairs, e.g. About → "At a glance". */
  facts?: Array<{ label: string; value: string }>;
  /** Prose paragraphs. */
  paragraphs?: string[];
  /** Small tag above the second section (Work → "Mobile app"). */
  badge?: string;
  /** Opening hours line on the contact page. */
  hours?: string;
  /** Search-engine fields — the dashboard edits these too. */
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  cta?: { title: string; body: string };
}

/** A service page: everything on it except the icon, order and related links. */
export interface ServiceTextDoc {
  name: string;
  summary: string;
  eyebrow: string;
  title: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  cards: Array<{ title: string; body: string }>;
  includes: string[];
  sections: Array<{ title: string; body: string; bullets?: string[] }>;
  faqs: Array<{ q: string; a: string }>;
  cta: { title: string; body: string };
}

/** The Rolldesk case study. */
export interface CaseTextDoc {
  name: string;
  tagline: string;
  eyebrow: string;
  title: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  screens: Array<{ title: string; caption: string }>;
  cards: Array<{ title: string; body: string }>;
  sections: Array<{ title: string; body: string }>;
  includes: string[];
  faqs: Array<{ q: string; a: string }>;
  cta: { title: string; body: string };
}

/* ------------------------------------------------------------------- keys */

export type ServiceKey = `services/${ServiceId}`;

export interface PageDocs {
  services: SimplePageDoc;
  work: SimplePageDoc;
  about: SimplePageDoc;
  pricing: SimplePageDoc;
  faq: SimplePageDoc;
  contact: SimplePageDoc;
  "work/rolldesk": CaseTextDoc;
  [key: `services/${string}`]: ServiceTextDoc;
}

export type PageKey = keyof PageDocs;

/** The list the dashboard and the export prompt walk, in site order. */
export const PAGES: Array<{ key: PageKey; label: string; path: string; kind: "simple" | "service" | "case" }> = [
  { key: "services", label: "Services index", path: "/services", kind: "simple" },
  { key: "services/business-websites", label: "Service · Business websites", path: "/services/business-websites", kind: "service" },
  { key: "services/ecommerce-websites", label: "Service · E-commerce", path: "/services/ecommerce-websites", kind: "service" },
  { key: "services/booking-systems", label: "Service · Booking systems", path: "/services/booking-systems", kind: "service" },
  { key: "services/custom-software", label: "Service · Custom software", path: "/services/custom-software", kind: "service" },
  { key: "services/cms", label: "Service · CMS", path: "/services/cms", kind: "service" },
  {
    key: "services/school-management-system",
    label: "Service · School management",
    path: "/services/school-management-system",
    kind: "service",
  },
  { key: "services/mobile-apps", label: "Service · Mobile apps", path: "/services/mobile-apps", kind: "service" },
  { key: "work", label: "Our work", path: "/work", kind: "simple" },
  { key: "work/rolldesk", label: "Case study · Rolldesk", path: "/work/rolldesk", kind: "case" },
  { key: "pricing", label: "Pricing", path: "/pricing", kind: "simple" },
  { key: "about", label: "About", path: "/about", kind: "simple" },
  { key: "faq", label: "FAQ", path: "/faq", kind: "simple" },
  { key: "contact", label: "Contact", path: "/contact", kind: "simple" },
];

/* --------------------------------------------------------------- defaults */

const serviceDoc = (copy: ServiceCopy): ServiceTextDoc => ({
  name: copy.name,
  summary: copy.summary,
  eyebrow: copy.eyebrow,
  title: copy.h1,
  intro: copy.intro,
  metaTitle: copy.metaTitle,
  metaDescription: copy.metaDescription,
  keywords: [...copy.keywords],
  cards: copy.highlights.map((item) => ({ title: item.title, body: item.body })),
  includes: [...copy.includes],
  sections: copy.sections.map((section) => ({
    title: section.title,
    body: section.body,
    ...(section.bullets ? { bullets: [...section.bullets] } : {}),
  })),
  faqs: copy.faqs.map((faq) => ({ q: faq.q, a: faq.a })),
  cta: { ...copy.cta },
});

const caseDoc = (copy: CaseStudy): CaseTextDoc => ({
  name: copy.name,
  tagline: copy.tagline,
  eyebrow: copy.eyebrow,
  title: copy.h1,
  intro: copy.intro,
  metaTitle: copy.metaTitle,
  metaDescription: copy.metaDescription,
  keywords: [...copy.keywords],
  screens: copy.screens.map((screen) => ({ ...screen })),
  cards: copy.features.map((feature) => ({ ...feature })),
  sections: copy.story.map((part) => ({ ...part })),
  includes: [...copy.stack],
  faqs: copy.faqs.map((faq) => ({ ...faq })),
  cta: { ...copy.cta },
});

const serviceDocs = (lang: Lang): Record<`services/${string}`, ServiceTextDoc> =>
  Object.fromEntries(
    (Object.keys(SERVICES[lang]) as ServiceId[]).map((id) => [`services/${id}`, serviceDoc(SERVICES[lang][id])]),
  );

const simpleEn: Omit<PageDocs, `services/${string}` | "work/rolldesk"> = {
  services: {
    eyebrow: "Services",
    metaTitle: "Services — Websites, Software, CMS & Apps | Firstform Ethiopia",
    metaDescription:
      "Five things we build for Ethiopian businesses: business websites, custom software, CMS dashboards, school management systems and mobile apps. Fixed prices, live in days.",
    keywords: ["web development services Ethiopia", "software company Addis Ababa", "website and app development Ethiopia"],
    title: "Websites, software and apps that actually run your business.",
    intro:
      "Each service has its own page, its own price and its own path to launch. Pick one — you see a working prototype before you pay.",
    heading: "Included in every service",
    headingBody: "The price is agreed before we start, and the code, the domain and the content stay yours.",
    items: [
      "Amharic and English copy",
      "A fast page on a mid-range phone",
      "Search-engine basics: titles, sitemap, schema",
      "A simple dashboard for editing — no developer needed",
      "Design that works on the phone your customers use",
      "One year of technical support",
    ],
    subheading: "Not sure which one?",
    cta: {
      title: "Where do we start?",
      body: "Tell us your business name and what you do. We send a working prototype of your own site within 24–48 hours.",
    },
  },
  work: {
    eyebrow: "Our work",
    metaTitle: "Our Work — Live Websites & Apps Built in Ethiopia | Firstform",
    metaDescription:
      "Real websites and apps we designed and built for Ethiopian businesses: furniture showrooms, a skate park, a language school, a furnishing store, a corporate group and Rolldesk.",
    keywords: ["web design portfolio Ethiopia", "website examples Addis Ababa", "app portfolio Ethiopia"],
    title: "Websites and apps, live right now.",
    intro:
      "Every project below is a real, live site — open them and look. No mocked-up screenshots, no stock portfolios.",
    badge: "Mobile app",
    subheading: "Full case study",
    heading: "Rolldesk — our own product",
    headingBody:
      "A rental desk for skate shops in your pocket. Inventory, check-out, deposits, returns and daily takings — in three taps.",
    cta: {
      title: "Let the next one be yours.",
      body: "Send your business name and get your own prototype in 24–48 hours.",
    },
  },
  pricing: {
    eyebrow: "Pricing",
    metaTitle: "Website Prices in Ethiopia — 60,000 & 120,000 ETB | Firstform",
    metaDescription:
      "Clear website pricing in Ethiopian birr: Launch from 60,000 ETB, Business from 120,000 ETB, custom software and apps quoted per project. 50% after you approve the prototype.",
    keywords: ["website price Ethiopia", "website cost Addis Ababa", "web design pricing Ethiopia"],
    title: "Clear prices. No hidden extras.",
    intro:
      "Websites start at 60,000 ETB, and you only pay 50% once you approve the prototype. Custom software and apps are quoted per project, after a short call.",
    heading: "What moves the price?",
    headingBody:
      "The number of pages, languages, custom features (payments, logins, reporting) and how much content you already have. All of it is written down before we start.",
    items: [
      "Every price in Ethiopian birr",
      "50% to start, 50% on delivery",
      "One year of support included",
      "Domain and code belong to you",
    ],
    cta: {
      title: "Want an exact number?",
      body: "Tell us your business and what you do — we give you a written estimate today.",
    },
  },
  about: {
    eyebrow: "About",
    metaTitle: "About Firstform — a Web & Software Studio in Addis Ababa",
    metaDescription:
      "We are a small studio in Addis Ababa building websites, custom software and mobile apps for Ethiopian businesses — in Amharic and English, with a free prototype first.",
    keywords: ["about Firstform", "software studio Addis Ababa", "web agency Ethiopia"],
    title: "A small studio, doing the work itself.",
    intro:
      "Firstform is a web and software studio in Addis Ababa. You talk to the person who writes the code — no account manager, no outsourcing, no template.",
    paragraphs: [
      "We started from one question: why does a good small business look small online? In Ethiopia plenty of businesses do excellent work and still look unremarkable on a phone screen. That gap is the job.",
      "So we start with a prototype, every time. You see your own website on your own phone before you pay anything. If you don't like it, you walk away — that is not a contract clause, it is just how we prefer to work.",
      "Beyond websites we build software: school management, rental systems (Rolldesk is our own product) and internal tools. Everything we ship works in Amharic and English, and on the mid-range Android phone most of our clients' customers actually carry.",
    ],
    heading: "At a glance",
    badge: "See the work",
    facts: [
      { label: "Based in", value: "Addis Ababa, Ethiopia" },
      { label: "Languages", value: "Amharic · English" },
      { label: "We build", value: "Websites · Software · Apps" },
      { label: "First step", value: "Free prototype in 24–48 hours" },
    ],
    cta: {
      title: "Let's talk.",
      body: "Send your business name — a prototype follows within 24–48 hours.",
    },
  },
  faq: {
    eyebrow: "FAQ",
    metaTitle: "Website & Software Questions Answered | Firstform FAQ",
    metaDescription:
      "How the free prototype works, what a website costs in Ethiopia, how fast we deliver, who owns the code, and how a school or rental system gets built. Straight answers.",
    keywords: ["website FAQ Ethiopia", "how much does a website cost Ethiopia"],
    title: "The questions we get, answered straight.",
    intro:
      "Price, timing, ownership and support — all below. If something is missing, ask us on WhatsApp and we will answer the same day.",
    heading: "The short answers",
    cta: {
      title: "Still unsure?",
      body: "Message us on WhatsApp — a person, not a bot, answers.",
    },
  },
  contact: {
    eyebrow: "Contact",
    metaTitle: "Start Your Free Website Prototype | Firstform Ethiopia",
    metaDescription:
      "Send your business name and get a working prototype of your own website in 24–48 hours. No payment, no contract. WhatsApp, Telegram or a quick form — Addis Ababa.",
    keywords: ["free website prototype Ethiopia", "contact web designer Addis Ababa"],
    title: "Ask for your prototype.",
    intro:
      "Tell us your business name and what you do. Within 24–48 hours you get a working prototype of your own website — free.",
    hours: "Mon–Sat, 8:00–19:00 (EAT)",
    heading: "What happens next",
    items: ["We collect your business details", "A prototype lands in 24–48 hours", "Approved? You are live in 3 days"],
  },
};

const simpleAm: typeof simpleEn = {
  services: {
    eyebrow: "አገልግሎቶች",
    metaTitle: "አገልግሎቶች — ድረ-ገጽ፣ ሶፍትዌር፣ CMS እና አፕ | Firstform",
    metaDescription:
      "ለኢትዮጵያ ንግዶች የምንሠራቸው አምስት ነገሮች፦ የንግድ ድረ-ገጾች፣ ብጁ ሶፍትዌር፣ CMS ዳሽቦርዶች፣ የትምህርት ቤት አስተዳደርና የሞባይል አፖች።",
    keywords: ["የድረ-ገጽ አገልግሎት", "ሶፍትዌር ልማት አዲስ አበባ"],
    title: "ድረ-ገጽ፣ ሶፍትዌርና አፕ — ለንግድዎ የሚሠራ።",
    intro: "እያንዳንዱ አገልግሎት የራሱ ገጽ፣ የራሱ ዋጋና የራሱ ሂደት አለው። ይምረጡ፤ ናሙናውን ከመክፈል በፊት ያያሉ።",
    heading: "በሁሉም አገልግሎት ውስጥ ያለ",
    headingBody: "ዋጋው ከመጀመሩ በፊት ይስማማል። ኮዱ፣ ጎራውና ይዘቱ የእርስዎ ናቸው።",
    items: [
      "በአማርኛና በእንግሊዝኛ ይዘት",
      "በስልክ ላይ ፈጣን ገጽ",
      "የፍለጋ ምርጫ (SEO) መሠረት",
      "ከመስመር ውጭ ማሻሻያ ሳይኖር — ቀላል ዳሽቦርድ",
      "ከስልክ ጋር የተጣመረ ንድፍ",
      "የአንድ ዓመት የቴክኒክ ድጋፍ",
    ],
    subheading: "በፍጥነት ይወስኑ",
    cta: {
      title: "ከየት እንጀምር?",
      body: "የንግድዎን ስምና ምን እንደሚሠሩ ይንገሩን። በ24–48 ሰዓት የራስዎን ናሙና እንልካለን።",
    },
  },
  work: {
    eyebrow: "ሥራዎች",
    metaTitle: "ሥራዎቻችን — በኢትዮጵያ የተሠሩ ድረ-ገጾችና አፖች | Firstform",
    metaDescription:
      "ለኢትዮጵያ ንግዶች የሠራናቸው እውነተኛ ድረ-ገጾችና አፖች፦ የቤት እቃ ሱቆች፣ የስኬት ፓርክ፣ የቋንቋ ትምህርት ቤትና Rolldesk።",
    keywords: ["የድረ-ገጽ ሥራዎች", "የአፕ ሥራዎች"],
    title: "ድረ-ገጾች እና አፖች፣ በቀጥታ የሚሠሩ።",
    intro: "የሚከተሉት ሁሉም እንደነዚህ ያሉ እውነተኛ ፕሮጀክቶች ናቸው — ይክፈቷቸው፣ ይመልከቷቸው። ምንም የተዘጋጀ ምስል የለም።",
    badge: "ሞባይል አፕ",
    subheading: "ሙሉ ጥናቱ",
    heading: "Rolldesk — የእኛ ምርት",
    headingBody: "የስኬት ኪራይ ሱቆች ዴስክ በስልክ። ክምችት፣ ኪራይ፣ ተቀማጭ፣ መመለስና የቀን ገቢ — በሦስት ንክኪ።",
    cta: {
      title: "ቀጣዩ ሥራችን የእርስዎ ይሁን።",
      body: "የንግድዎን ስም ይላኩ፤ ናሙና በ24–48 ሰዓት።",
    },
  },
  pricing: {
    eyebrow: "ዋጋ",
    metaTitle: "የድረ-ገጽ ዋጋ በኢትዮጵያ — 60,000 እና 120,000 ብር | Firstform",
    metaDescription:
      "ግልጽ የድረ-ገጽ ዋጋ በብር፦ Launch ከ60,000 ብር፣ Business ከ120,000 ብር፣ ብጁ ሶፍትዌርና አፖች በፕሮጀክት ይጠቀሳሉ። 50% ናሙናውን ካጸደቁ በኋላ።",
    keywords: ["የድረ-ገጽ ዋጋ", "የድረ-ገጽ ወጪ አዲስ አበባ"],
    title: "ግልጽ ዋጋ። ድብቅ ክፍያ የለም።",
    intro: "ድረ-ገጽ ከ60,000 ብር ጀምሮ። 50% ናሙናውን ካጸደቁ በኋላ ብቻ ይከፍላሉ። ብጁ ሶፍትዌርና አፖች በፕሮጀክት ይጠቀሳሉ።",
    heading: "ዋጋውን የሚወስነው ምንድን ነው?",
    headingBody: "የገጾቹ ብዛት፣ ቋንቋ፣ ብጁ ተግባራት (ክፍያ፣ ምዝገባ፣ ሪፖርት) እና የይዘት መጠን። ሁሉንም ከመጀመራችን በፊት በጽሑፍ እናስረዳለን።",
    items: ["ሁሉም ዋጋ በብር", "50% በመጀመሪያ፣ 50% ሲያልቅ", "የአንድ ዓመት ድጋፍ", "ጎራና ኮድ የእርስዎ"],
    cta: {
      title: "ትክክለኛ ዋጋ ይፈልጋሉ?",
      body: "የንግድዎን ስምና ምን እንደሚሠሩ ይንገሩን — ዛሬውኑ ግምት እንሰጣለን።",
    },
  },
  about: {
    eyebrow: "ስለ እኛ",
    metaTitle: "ስለ ፈርስትፎርም — በአዲስ አበባ የድረ-ገጽና ሶፍትዌር ስቱዲዮ",
    metaDescription:
      "እኛ በአዲስ አበባ የምንገኝ ትንሽ ስቱዲዮ ነን፤ ለኢትዮጵያ ንግዶች ድረ-ገጽ፣ ብጁ ሶፍትዌርና የሞባይል አፕ እንሠራለን — በአማርኛና በእንግሊዝኛ፣ መጀመሪያ በነጻ ናሙና።",
    keywords: ["ስለ ፈርስትፎርም", "ሶፍትዌር ስቱዲዮ አዲስ አበባ"],
    title: "ትንሽ ስቱዲዮ፣ ቀጥታ ሥራ።",
    intro: "ፈርስትፎርም በአዲስ አበባ የሚገኝ የድረ-ገጽና የሶፍትዌር ስቱዲዮ ነው። ከባለቤቱ ጋር በቀጥታ ይነጋገራሉ — ወኪል የለም፣ ቀጣሪ የለም።",
    paragraphs: [
      "እንጀምረው የነበረው በአንድ ጥያቄ ነው፦ ትንሽ ንግድ በቴክኖሎጂ ምክንያት ለምን ትልቅ ይመስላል? በኢትዮጵያ ብዙ ንግዶች ጥሩ ሥራ ይሠራሉ፣ ግን በመስመር ላይ ሲታዩ ትንሽ ይመስላሉ። ያ ክፍተት ነው የምንሠራበት።",
      "ስለዚህ ሁልጊዜ በናሙና እንጀምራለን። ከመክፈልዎ በፊት የራስዎን ድረ-ገጽ በስልክዎ ላይ ያያሉ። ያልወደዱት ከሆነ ምንም አይከፍሉም — እና ያንን በውል አልመሠረትነውም፣ በቃላችን ነው።",
      "ከድረ-ገጽ በላይ ሶፍትዌር እንሠራለን፦ የትምህርት ቤት አስተዳደር፣ የኪራይ ሥርዓት (Rolldesk የራሳችን ምርት ነው) እና የንግድ ውስጥ መሣሪያዎች። ሁሉም በአማርኛና በእንግሊዝኛ ይሠራሉ።",
    ],
    heading: "በአጭሩ",
    badge: "ሥራዎቻችንን ይመልከቱ",
    facts: [
      { label: "ስፍራ", value: "አዲስ አበባ፣ ኢትዮጵያ" },
      { label: "ቋንቋዎች", value: "አማርኛ · እንግሊዝኛ" },
      { label: "የምንሠራው", value: "ድረ-ገጽ · ሶፍትዌር · አፕ" },
      { label: "የመጀመሪያ እርምጃ", value: "ነጻ ናሙና በ24–48 ሰዓት" },
    ],
    cta: {
      title: "እንነጋገር።",
      body: "የንግድዎን ስም ይላኩ — ናሙና በ24–48 ሰዓት።",
    },
  },
  faq: {
    eyebrow: "ጥያቄዎች",
    metaTitle: "የድረ-ገጽና የሶፍትዌር ጥያቄዎች — መልሶች | Firstform",
    metaDescription:
      "ነጻ ናሙና እንዴት ይሠራል፣ ድረ-ገጽ በኢትዮጵያ ምን ያስከፍላል፣ ምን ያህል ፈጣን ነን፣ ኮዱ የማን ነው — ቀጥተኛ መልሶች።",
    keywords: ["የድረ-ገጽ ጥያቄዎች"],
    title: "ጥያቄዎችዎ፣ በቀጥታ የተመለሱ።",
    intro: "ዋጋ፣ ጊዜ፣ ባለቤትነትና ድጋፍ — ሁሉም ከዚህ በታች። የማያገኙት ካለ በዋትስአፕ ይጠይቁ።",
    heading: "በአጭሩ",
    cta: {
      title: "መልስ አላገኙም?",
      body: "በዋትስአፕ ይጻፉልን — በእጀታው ላይ ያለ ሰው ይመልስልዎታል።",
    },
  },
  contact: {
    eyebrow: "ግንኙነት",
    metaTitle: "ነጻ የድረ-ገጽ ናሙና ይጀምሩ | Firstform",
    metaDescription:
      "የንግድዎን ስም ይላኩ፤ በ24–48 ሰዓት ውስጥ የራስዎን ድረ-ገጽ ናሙና ያገኛሉ። ክፍያ የለም፣ ውል የለም። በዋትስአፕ፣ በቴሌግራም ወይም በቅጽ።",
    keywords: ["ነጻ ድረ-ገጽ ናሙና"],
    title: "ናሙናዎን ይጠይቁ።",
    intro: "የንግድዎን ስምና ምን እንደሚሠሩ ብቻ ይንገሩን። በ24–48 ሰዓት ውስጥ የራስዎን ድረ-ገጽ ናሙና እንልካለን — ያለ ክፍያ።",
    hours: "ሰኞ–ቅዳሜ፣ 8:00–19:00 (EAT)",
    heading: "ከዚያ ምን ይሆናል?",
    items: ["የንግድዎን መረጃ እንሰበስባለን", "በ24–48 ሰዓት ናሙና እንልካለን", "ያጸደቁት ከሆነ በ3 ቀናት በመስመር ላይ"],
  },
};

const build = (lang: Lang): PageDocs => ({
  ...(simpleEn as unknown as PageDocs),
  ...(lang === "am" ? (simpleAm as unknown as PageDocs) : {}),
  ...serviceDocs(lang),
  "work/rolldesk": caseDoc(ROLDLESK[lang]),
});

/** Defaults for every page, per language. The document is layered over this. */
export const PAGE_TEXT: Record<Lang, PageDocs> = {
  en: build("en"),
  am: build("am"),
};

/** One service page's copy, out of the site document. */
export function serviceText(pages: PageDocs, id: ServiceId): ServiceTextDoc {
  return pages[`services/${id}`];
}
