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
check("hero illustration is the compressed webp", /hero-devices\.webp/.test(hero));

/* --------------------------------------- feature art needs no image files */
const art = readFileSync("src/components/FeatureArt.tsx", "utf8");
check("eight feature scenes are drawn in code", /const scenes = \[/.test(art));
check("feature art ships no raster assets", !/\.(webp|png|jpg)/.test(art));

/* --------------------------------------- admin route is not guessable */
const adminPath = readFileSync("src/lib/adminPath.ts", "utf8");
const adminRoute = adminPath.match(/fallback = "([^"]+)"/)?.[1] ?? "";
check("admin route is long and random-looking", /^\/[a-z]+\/[a-z0-9]{8,}$/.test(adminRoute), adminRoute);

const app = readFileSync("src/App.tsx", "utf8");
check("unknown URLs render the 404 page", /<NotFound \/>/.test(app));
check("the dashboard is only mounted on the secret path", /isAdminPath\(pathname\)/.test(app));

console.log(`\n${pass}/${pass + fails.length} design checks passed`);
if (fails.length) {
  console.log(fails.map((f) => `  ✗ ${f}`).join("\n"));
  process.exit(1);
}
