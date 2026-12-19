/**
 * Design-integrity checks.
 *
 * These catch the silent failures that a build happily accepts but a visitor
 * sees: a Tailwind colour that was never defined (border falls back to
 * currentColor), a `group-hover/name:` variant with no matching `group/name:`
 * (the hover state can never fire), and the giant animated blur filters that
 * made the page stutter on mid-range phones.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

let pass = 0;
const fails = [];

function check(name, ok, detail = "") {
  if (ok) {
    pass++;
  } else {
    fails.push(`${name}${detail ? ` — ${detail}` : ""}`);
  }
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(tsx|ts)$/.test(entry)) out.push(full);
  }
  return out;
}

const css = readFileSync("src/index.css", "utf8");
const files = walk("src");

/* ---------------------------------------------- palette tokens exist */
const defined = new Set(
  [...css.matchAll(/--color-([a-z]+)-([0-9]+)\s*:/g)].map((m) => `${m[1]}-${m[2]}`),
);
const custom = new Set(["ink", "accent", "sage", "sand", "clay"]);
const unknown = new Map();

for (const file of files) {
  const src = readFileSync(file, "utf8");
  for (const m of src.matchAll(
    /(?:text|bg|border|ring|from|via|to|fill|stroke|divide|shadow|outline|decoration|caret)-([a-z]+)-([0-9]{2,3})\b/g,
  )) {
    const family = m[1];
    if (!custom.has(family)) continue;
    const token = `${family}-${m[2]}`;
    if (defined.has(token)) continue;
    unknown.set(token, file);
  }
}
check(
  "every colour token used in the UI is defined",
  unknown.size === 0,
  [...unknown].map(([token, file]) => `${token} in ${file}`).join(", "),
);

/* ------------------------------------ named hover groups are declared */
const orphanGroups = [];
for (const file of files) {
  const src = readFileSync(file, "utf8");
  const used = new Set([...src.matchAll(/group-hover\/([a-zA-Z0-9_-]+):/g)].map((m) => m[1]));
  if (!used.size) continue;
  const declared = new Set([...src.matchAll(/\bgroup\/([a-zA-Z0-9_-]+)\b/g)].map((m) => m[1]));
  for (const name of used) if (!declared.has(name)) orphanGroups.push(`${name} in ${file}`);
}
check("named hover groups have a matching group/ marker", orphanGroups.length === 0, orphanGroups.join(", "));

/* ------------------------------------------------ no heavy blur filters */
const heavyBlur = [];
for (const file of files) {
  const src = readFileSync(file, "utf8");
  for (const m of src.matchAll(/blur-\[(\d+)px\]/g)) {
    if (Number(m[1]) >= 48) heavyBlur.push(`${m[0]} in ${file}`);
  }
}
check("no large blur filters left in the markup", heavyBlur.length === 0, heavyBlur.join(", "));

/* ------------------------------- long copy is allowed to wrap anywhere */
check("headings can break long words", /overflow-wrap:\s*break-word/.test(css));
check("card rails fade out at both edges", /\.edge-rail\s*\{[\s\S]*?mask-image/.test(css));
check("rail padding matches the container", /\.edge-rail[\s\S]*?calc\(\(100% - 80rem\) \/ 2/.test(css));
check(
  "panels are clipped instead of widening the page",
  /overflow-x:\s*clip/.test(css),
);

/* --------------------------------------------- hero animation is gated */
const hero = readFileSync("src/components/Hero.tsx", "utf8");
check("hero entrance waits one frame before playing", /hero-ready/.test(hero) && /requestAnimationFrame/.test(hero));
check("stock hero art is recognised so the built-in sky scene wins", /hero-devices\.webp/.test(hero));

/* --------------------------------------- feature art needs no image files */
const art = readFileSync("src/components/FeatureArt.tsx", "utf8");
check("eight feature scenes are drawn in code", /const scenes = \[/.test(art));
const kit = readFileSync("src/components/mini/kit.tsx", "utf8");
check("the scenes sit on one sand stage", /radial-gradient\(130% 92% at 50% 0%/.test(kit) && /stage/.test(art));
check("every screen shares one hairline card", /export const screen =/.test(kit) && /rounded-\[14px\]/.test(kit));
check("every screen has a micro-label and a status pill", /export function Head\(/.test(kit) && /export function Pill\(/.test(kit));
check("the speed ring is filled by the view, not by CSS alone", /\.mu-ring/.test(css) && /data-art-live/.test(art));
check("the artwork is visible before JavaScript decides to animate it", !/\.mu-ring[\s\S]{0,120}opacity: 0/.test(css));
check("feature art ships no raster assets", !/\.(webp|png|jpg)/.test(art));

/* ------------------------------------------------- transparent tab icon */
const favicon = readFileSync("public/favicon.svg", "utf8");
const icon = readFileSync("public/icon.svg", "utf8");
check("tab icon and app icon are the same transparent monogram", favicon === icon && !/<rect/.test(favicon));
check("the shared mark carries the brand gradients", /#50c8ff/.test(favicon) && /#1511d8/.test(favicon));
check("the opaque home-screen tile is deep navy, not white", /<rect[^>]*fill="url\(#ff-tile-sheen\)"/.test(readFileSync("public/icon-tile.svg", "utf8")));

const html = readFileSync("index.html", "utf8");
check("head points at the shared tile", /rel="icon" href="\/favicon\.svg"/.test(html));
check("apple-touch icon is an opaque png", /rel="apple-touch-icon" href="\/apple-touch-icon\.png"/.test(html));
check("safari mask-icon is a monochrome mask", /rel="mask-icon" href="\/mask-icon\.svg"/.test(html));
check("no stray app-icon link left in the tab", !/rel="icon" href="\/icon\.svg"/.test(html));
check("fonts do not block the first paint", /fonts\.googleapis[\s\S]{0,400}media="print"/.test(html));

/* ------------------------------------------------------ load strategy */
const vite = readFileSync("vite.config.ts", "utf8");
check("the build ships cacheable assets by default", /SINGLE_FILE/.test(vite));
const appSrc = readFileSync("src/App.tsx", "utf8");
check("the dashboard is a lazy chunk", /lazy\(\(\) => import\("\.\/pages\/AdminApp"\)\)/.test(appSrc));
check("low-power mode is decided before paint", /applyPerfMode/.test(readFileSync("src/main.tsx", "utf8")));
check(
  "scroll-revealed sections are never skipped by content-visibility",
  !/content-visibility:\s*auto/.test(css) && !/\bcv-auto\b/.test(readFileSync("src/components/Compare.tsx", "utf8")),
);
const features = readFileSync("src/components/Features.tsx", "utf8");
check("feature cards are a parallax layer of their own", /useParallax<HTMLDivElement>\(CARD_DRIFT/.test(features));
check("the card rail leaves room for the drift so nothing is clipped", /edge-rail[\s\S]{0,400}py-9/.test(features));
check("the artwork bleed is wider than the drift", /inset-\[-14%\]/.test(features));

/* ------------------------------- pricing + comparison stay swipeable on phones */
const pricing = readFileSync("src/components/Pricing.tsx", "utf8");
const compare = readFileSync("src/components/Compare.tsx", "utf8");
check(
  "pricing plans swipe sideways in a snap rail on phones",
  /snap-x snap-mandatory/.test(pricing) && /w-\[84vw\] max-w-\[340px\]/.test(pricing),
);
check("comparison is one table that scrolls sideways, not stacked cards", /min-w-\[600px\]/.test(compare) && /overflow-x-auto/.test(compare));
check("the comparison keeps our column pinned while it scrolls", /sticky left-0/.test(compare));
check("no comparison layout is hidden on phones", !/md:hidden[\s\S]{0,80}c\.rows/.test(compare));
check("lite mode disables blur and parallax", /\[data-perf="lite"\][\s\S]*backdrop-filter:\s*none/.test(css));

/* --------------------------------------- admin route is not guessable */
const adminPath = readFileSync("src/lib/adminPath.ts", "utf8");
const adminRoute = adminPath.match(/fallback = "([^"]+)"/)?.[1] ?? "";
check("admin route is long and random-looking", /^\/[a-z]+\/[a-z0-9]{8,}$/.test(adminRoute), adminRoute);

const app = readFileSync("src/App.tsx", "utf8") + readFileSync("src/pages/site/Site.tsx", "utf8");
check("unknown URLs render the 404 page", /<NotFound \/>/.test(app));
check("the dashboard is only mounted on the secret path", /isAdminPath\(pathname\)/.test(app));

/* ------------------------------------------------- the dashboard survives a phone */
const shell = readFileSync("src/pages/admin/Shell.tsx", "utf8");
const dashboard = readFileSync("src/pages/AdminDashboard.tsx", "utf8");
const ui = readFileSync("src/pages/admin/ui.tsx", "utf8");

check("the dashboard column can break a long word instead of widening the page", /\[overflow-wrap:anywhere\]/.test(shell));
check("the phone header respects the notch", /safe-area-inset-top/.test(shell));
check("the publish dialog cannot grow past the screen", /max-h-\[calc\(100dvh/.test(shell));
check("the section rail fades where it scrolls away", /from-\[#f7f4ee\]/.test(shell));
check("toasts wrap on a narrow screen", /max-w-\[calc\(100vw/.test(shell));
check("cards are allowed to shrink inside a grid", /min-w-0 rounded-\[20px\]/.test(ui));
check("the AI import pane is mounted with the other panes", /ImportPane/.test(dashboard) && /visited.includes\("import"\)/.test(dashboard));
check("the AI import tab is in the navigation", /id: "import"/.test(shell));

/* -------------------------------------- each page draws its own screen */
const pageArt = readFileSync("src/components/PageArt.tsx", "utf8");
const pageHero = readFileSync("src/components/Page.tsx", "utf8");
const servicePage = readFileSync("src/pages/site/ServicePage.tsx", "utf8");
const cmsSrc = readFileSync("src/lib/cms.ts", "utf8");

check("service pages no longer borrow the feature-card drawings", !/FeatureArt/.test(pageHero) && !/FeatureArt/.test(servicePage));
check("every service has its own screen", ["business-websites", "ecommerce-websites", "booking-systems", "custom-software", "cms", "school-management-system", "rolldesk"].every((id) => pageArt.includes(`"${id}"`)));
check("the school page shows a register, not a domain panel", /Grade 8A/.test(pageArt) && /present today/.test(pageArt));
check("an uploaded photo replaces the drawing on a page", /page-\$\{art\}/.test(pageHero) && /PAGE_SLOTS/.test(cmsSrc));
check("page heroes are editable in the dashboard", /PAGE_SLOTS/.test(readFileSync("src/pages/admin/ImagesPane.tsx", "utf8")));

console.log(`\n${pass}/${pass + fails.length} design checks passed`);
if (fails.length) {
  console.log(fails.map((f) => `  ✗ ${f}`).join("\n"));
  process.exit(1);
}
