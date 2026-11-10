/* Generates the public CMS seed payload from the checked-in site copy. */
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const bundle = path.join(root, "node_modules/.cache/i18n-seed.cjs");
fs.mkdirSync(path.dirname(bundle), { recursive: true });
execFileSync(path.join(root, "node_modules/.bin/esbuild"), [
  path.join(root, "src/i18n.ts"),
  "--bundle",
  "--platform=node",
  "--format=cjs",
  `--outfile=${bundle}`,
], { stdio: "ignore" });
const { dict, PROJECTS, CONTACT } = require(bundle);

const q = (s) => String(s ?? "");
function flatten(value, prefix = "", out = []) {
  if (typeof value === "function") return out;
  if (Array.isArray(value)) {
    out.push({ key: prefix, value: JSON.stringify(value), type: "json" });
    return out;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, out);
    }
    return out;
  }
  out.push({ key: prefix, value: q(value), type: "text" });
  return out;
}

const content = [];
const copy = { en: {}, am: {} };
for (const lang of ["en", "am"]) {
  const leaves = flatten(dict[lang]);
  for (const leaf of leaves) {
    const group = leaf.key.split(".")[0];
    copy[lang][leaf.key] = leaf.value;
    content.push({
      key: leaf.key,
      lang,
      value: leaf.value,
      group_label: group,
      field_type: leaf.type === "json" ? "json" : leaf.value.length > 120 ? "textarea" : "text",
      sort_order: 0,
    });
  }
}

const palettes = ["cobalt", "sage", "sunset", "mint", "amber", "sky"];
const projects = PROJECTS.map((p, i) => ({
  id: p.id,
  title: p.name,
  category_en: dict.en.showcase.projects[i].category,
  category_am: dict.am.showcase.projects[i].category,
  description_en: dict.en.showcase.projects[i].desc,
  description_am: dict.am.showcase.projects[i].desc,
  url: p.url,
  image_url: null,
  palette: palettes[i % palettes.length],
  accent: p.accent,
  featured: i === 0,
  visible: true,
  sort_order: i,
}));

const planSlugs = ["launch", "business", "custom"];
const packages = planSlugs.map((slug, i) => {
  const en = dict.en.pricing.plans[i];
  const am = dict.am.pricing.plans[i];
  return {
    id: slug,
    slug,
    name_en: en.name,
    name_am: am.name,
    price_etb: en.amount || null,
    price_note_en: `${en.price} ${en.currency}`.trim(),
    price_note_am: `${am.price} ${am.currency}`.trim(),
    summary_en: en.desc,
    summary_am: am.desc,
    features: { en: en.features, am: am.features },
    featured: i === 1,
    visible: true,
    sort_order: i,
  };
});

const faqs = dict.en.faq.items.map((item, i) => {
  const am = dict.am.faq.items[i];
  return {
    id: `faq-${i}`,
    question_en: item.q,
    question_am: am.q,
    answer_en: item.a,
    answer_am: am.a,
    visible: true,
    sort_order: i,
  };
});

const settings = {
  id: 1,
  brand: "Firstform",
  tagline_en: dict.en.footer.tagline,
  tagline_am: dict.am.footer.tagline,
  email: "",
  phone: CONTACT.phoneIntl,
  whatsapp: CONTACT.whatsapp,
  telegram: CONTACT.telegram,
  city: "Addis Ababa, Ethiopia",
  address_en: "Addis Ababa, Ethiopia",
  address_am: "አዲስ አበባ፣ ኢትዮጵያ",
  renewal_note_en: dict.en.pricing.note,
  renewal_note_am: dict.am.pricing.note,
  payment_terms_en: "50% after prototype approval, 50% when the site goes live.",
  payment_terms_am: "ናሙናውን ካጸደቁ በኋላ 50%፣ ድረ-ገጹ በሥራ ላይ ሲውል 50%።",
  announcement_en: "",
  announcement_am: "",
  theme: {
    primary: "#2f56d6",
    accent: "#f59e0b",
    background: "#f8f7f1",
    ink: "#0a0a0b",
    font: "Inter",
    radius: "24px",
  },
  layout: {
    sections: ["hero", "proof", "showcase", "features", "process", "trust", "pricing", "compare", "why", "faq", "prototype", "cta"],
    featuresStyle: "cards",
    processStyle: "centered_timeline",
    footerArt: "watercolor",
    showOfferBar: true,
  },
  numbers: {
    launchPriceEtb: 60000,
    businessPriceEtb: 120000,
    deliveryDays: 3,
    replyHours: 24,
    supportDays: 30,
  },
  links: {
    whatsapp: CONTACT.whatsapp,
    telegram: CONTACT.telegram,
    phone: `tel:${CONTACT.phoneIntl}`,
    email: "",
    map: "https://maps.google.com/?q=Addis+Ababa",
  },
  copy,
};

const payload = { settings, content, projects, packages, faqs };
const out = path.join(root, "supabase/seed.json");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(payload));
console.log(`Wrote ${path.relative(root, out)}: ${fs.statSync(out).size} bytes, ${content.length} content rows, ${projects.length} projects, ${packages.length} packages, ${faqs.length} FAQs.`);
