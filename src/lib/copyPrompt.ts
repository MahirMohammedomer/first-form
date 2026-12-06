import type { Dict } from "../i18n";
import { PAGES } from "../content/pages";

/**
 * The prompt the owner pastes into their own AI model.
 *
 * The dashboard can only accept a JSON file it recognises, so the prompt is not
 * a polite description of what we would like: it carries the exact shape, the
 * current text in both languages, the rules that keep the layout intact, and a
 * map of where every section appears on the site. Copy the whole thing, paste
 * it into the model, ask for the changes, and upload what comes back.
 */

type Section = { key: string; where: string; limit?: string };

/** One line per top-level section: what it is, and where a visitor sees it. */
const SECTIONS: Section[] = [
  { key: "meta", where: "The browser tab title and the description Google and WhatsApp show for every page." , limit: "title ≤ 60 characters, description ≤ 155" },
  { key: "nav", where: "The top navigation: link labels, the menu button and the language switcher." },
  { key: "hero", where: "The first screen: the badge, the three-line headline (title1/title2/title3), the paragraph under it, the two buttons, the note, and the four proof numbers in `stats`." , limit: "title1–3: 3–18 characters each, so each stays on its own line on a phone" },
  { key: "proof", where: "The small confidence line directly under the hero." },
  {
    key: "pages",
    where: `Every page except the home page — one entry per page: ${PAGES.map((page) => `${page.key} (${page.label}, /${page.key})`).join("; ")}. Each entry holds that page's hero (eyebrow, title, intro), its body headings and paragraphs, checklists, facts, cards, sections, FAQs, its own metaTitle / metaDescription / keywords for Google, and its closing cta.`,
  },
  { key: "notFound", where: "The 404 page." },
  { key: "features", where: "The eight feature cards: `items[]` holds one card each (title, body, cta). `cardCta` is the link on every card." , limit: "card titles ≤ 40 characters, card bodies ≤ 150" },
  { key: "showcase", where: "“Our work”: the heading, the live-site captions and the swipe hints. Project names, categories and descriptions live in the Projects tab, not here." },
  { key: "compare", where: "The comparison table: column labels in `cols` and the row labels in `rows`." },
  { key: "form", where: "The free-prototype form on the home page: field labels, the business-type options, the consent line and the two send buttons." },
  { key: "process", where: "“How it works”: `steps[]` is Day 0, Day 1, Day 2–3 and launch." },
  { key: "trust", where: "The trust strip under the process (guarantees, payment terms, ownership)." },
  { key: "pricing", where: "The pricing heading, the “most popular” badge, the one-time label and the domain/hosting note. Prices themselves are in the Plans tab." },
  { key: "offer", where: "The free-prototype band: the promise, the fine print and its button." },
  { key: "why", where: "“Why a website”: `reasons[]` holds one reason each." },
  { key: "faq", where: "The FAQ heading. The questions and answers themselves are in the FAQ tab, not here." },
  { key: "cta", where: "The closing call to action before the footer: eyebrow, title, subtitle, the reply-time line (micro) and the call label." },
  { key: "footer", where: "The footer: the short pitch, the column titles and the legal line." },
  { key: "floating", where: "The floating WhatsApp / Telegram / call buttons that follow the visitor." },
  { key: "a11y", where: "Screen-reader labels. Keep these descriptive; they are never shown visually." },
  { key: "images", where: "Alt text for the pictures. Do not change picture URLs from here — use the Images tab." },
  { key: "share", where: "The default text when a visitor shares the site." },
  { key: "holidays", where: "The seasonal banner copy, shown only when the owner switches it on." },
  { key: "reviews", where: "The heading of the reviews section. The reviews themselves are moderated in the Reviews tab." },
];

const LIMITS = `
Keep the shape usable on a 360px phone:
- Headlines: short. If a line needs two screens to read, it is too long.
- Button and tab labels: at most three words.
- Paragraphs: one idea, 2–3 sentences.
- Never invent prices, phone numbers, email addresses or URLs. Copy them exactly.`.trim();

const TONE = `
Write like a person from Addis Ababa talking to a business owner, not like an agency brochure:
- Concrete and calm. Short sentences. No buzzwords ("leverage", "synergy", "cutting-edge").
- Say what the visitor gets and how fast, in plain words.
- Keep the free-prototype promise honest and specific.
- Amharic must read as if written by a native speaker in Ge'ez script, not translated word by word. Numbers, prices and phone numbers stay in Latin digits.`.trim();

function sectionMap(): string {
  return SECTIONS.map((section) => {
    const limit = section.limit ? ` (${section.limit})` : "";
    return `- \`${section.key}\` — ${section.where}${limit}`;
  }).join("\n");
}

/** A compact, model-friendly view of the copy: no empty values, stable order. */
function pretty(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

export interface PromptOptions {
  en: Dict | unknown;
  am: Dict | unknown;
  /** What the owner wants changed, in their own words. */
  brief?: string;
}

/** The main prompt: full rewrite of both languages. */
export function buildRewritePrompt({ en, am, brief }: PromptOptions): string {
  return `You are rewriting the text of firstform.pro.et — the website of Firstform, a web studio in Addis Ababa that builds websites, custom software and mobile apps for Ethiopian businesses (free prototype, live in 3 days, Amharic + English).

# What I need back

ONE JSON object, nothing else. No explanation, no markdown fences, no comments inside the JSON.

{
  "en": { ...same shape as the English template below... },
  "am": { ...same shape, written in Amharic (Ge'ez script)... }
}

# The rules that keep the layout intact

- Keep every key. Keep the same nesting. Do not add or rename keys.
- Arrays: keep the same number of items unless the section says otherwise. Each item keeps its keys.
- Values must stay the same type: text stays text, numbers stay numbers, true/false stay true/false.
- Plain text only: no markdown, no HTML, no emoji, no quotation marks around whole values unless they are dialogue.
- ${LIMITS.split("\n").join("\n  ")}

# Where each part appears

${sectionMap()}

# Tone

${TONE}

# What to change

${brief?.trim() || "Rewrite the whole site in a sharper, more confident voice. Keep every fact, price and phone number exactly as it is."}

# The current English copy (rewrite this, keep the shape)

\`\`\`json
${pretty(en)}
\`\`\`

# The current Amharic copy (rewrite this, keep the shape)

\`\`\`json
${pretty(am)}
\`\`\`

Reply with the JSON object only.`;
}

/** A shorter prompt for when the model already has the text. */
export function buildShapePrompt(brief?: string): string {
  return `You are writing the copy for firstform.pro.et, a web studio in Addis Ababa.

Reply with ONE JSON object and nothing else, in this shape:

{ "en": { ...English copy... }, "am": { ...Amharic copy, Ge'ez script... } }

Sections and where they appear:

${sectionMap()}

Rules that keep the layout intact:

- Same keys, same nesting, same array lengths as the JSON file I paste next.
- Plain text only: no markdown, no HTML, no emoji.
- ${LIMITS.split("\n").join("\n- ")}
- Never invent prices, phone numbers, emails or URLs.

Tone:

${TONE}

What to change:

${brief?.trim() || "Rewrite everything in a sharper, more confident voice. Keep every fact, price and phone number exactly as it is."}

I will paste the current JSON in the next message. Reply with the rewritten JSON only.`;
}

/** The JSON the owner downloads and hands to the model as the skeleton. */
export function currentCopyFile(en: unknown, am: unknown): string {
  return `${JSON.stringify({ en, am }, null, 2)}\n`;
}
