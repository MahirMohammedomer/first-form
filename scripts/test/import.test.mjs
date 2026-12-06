/**
 * The JSON import has one job: accept what a model really sends back, and
 * refuse (loudly, without writing) what it cannot safely use.
 *
 *   node scripts/test/import.test.mjs
 */
import { build } from "esbuild";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const dir = await mkdtemp(join(tmpdir(), "ff-import-"));

const entry = join(dir, "entry.ts");
await writeFile(
  entry,
  `export { planImport, changedSections } from ${JSON.stringify(resolve(root, "src/lib/copyImport.ts"))};
   export { buildRewritePrompt, buildShapePrompt, currentCopyFile } from ${JSON.stringify(resolve(root, "src/lib/copyPrompt.ts"))};
   export { dict } from ${JSON.stringify(resolve(root, "src/i18n.ts"))};
   export { mergeDoc } from ${JSON.stringify(resolve(root, "src/lib/cms.ts"))};`,
);

const bundle = join(dir, "import.mjs");
await build({ entryPoints: [entry], bundle: true, format: "esm", platform: "neutral", outfile: bundle, logLevel: "warning" });

const { planImport, changedSections, buildRewritePrompt, buildShapePrompt, currentCopyFile, dict, mergeDoc } = await import(bundle);

let pass = 0;
const failures = [];
function check(name, fn) {
  try {
    fn();
    pass++;
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
  }
}
function eq(actual, expected, label) {
  if (actual !== expected) throw new Error(`${label} — expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

const clone = (value) => JSON.parse(JSON.stringify(value));
const full = { en: clone(dict.en), am: clone(dict.am) };

/* ------------------------------------------------------------ happy paths */

check("a full document from the prompt is accepted with no errors", () => {
  const plan = planImport(JSON.stringify(full));
  eq(plan.errors.length, 0, "errors");
  eq(plan.sections.en, Object.keys(dict.en).length, "en sections");
  eq(plan.sections.am, Object.keys(dict.am).length, "am sections");
  eq(plan.counts.en, 0, "nothing changed yet");
});

check("one edited string is a single reported change", () => {
  const next = clone(full);
  next.en.hero.title1 = "Sites that sell";
  const plan = planImport(JSON.stringify(next));
  eq(plan.errors.length, 0, "errors");
  eq(plan.counts.en, 1, "changed leaves");
  eq(plan.counts.am, 0, "am untouched");
  eq(plan.changes[0].path, "hero.title1", "path");
  eq(plan.changes[0].from, dict.en.hero.title1, "old value");
  eq(changedSections(plan.changes, "en").join(","), "hero", "section");
});

check("Amharic-only updates are counted separately", () => {
  const next = { am: clone(dict.am) };
  next.am.cta.title = "ዛሬ ይጀምሩ";
  const plan = planImport(JSON.stringify(next));
  eq(plan.errors.length, 0, "errors");
  eq(plan.counts.am, 1, "am changes");
  eq(plan.en, undefined, "no english payload");
});

/* --------------------------------------------------------- model quirks */

check("a wrapper key is unwrapped", () => {
  const plan = planImport(JSON.stringify({ copy: { en: { hero: { title1: "Hello" } } } }));
  eq(plan.errors.length, 0, "errors");
  eq(plan.en.hero.title1, "Hello", "unwrapped value");
  if (!plan.warnings.some((w) => w.includes("copy"))) throw new Error("should mention the unwrap");
});

check("_comment helper keys are dropped, not written to the database", () => {
  const next = clone(full);
  next.en._comment = "I rewrote the hero";
  next.en.hero.junk = "internal";
  const plan = planImport(JSON.stringify(next));
  eq(plan.errors.length, 0, "errors");
  eq(plan.en._comment, undefined, "_comment");
  eq(plan.en.hero.junk, undefined, "hero.junk");
  if (!plan.ignoredKeys.includes("hero.junk")) throw new Error("unused key should be reported");
});

check("a number where text belongs is stringified, not thrown away", () => {
  const next = { en: { hero: { title1: 2019 } } };
  const plan = planImport(JSON.stringify(next));
  eq(plan.errors.length, 0, "errors");
  eq(plan.en.hero.title1, "2019", "coerced");
});

check("a bare English document is read as English", () => {
  const plan = planImport(JSON.stringify({ hero: { title1: "Bare" } }));
  eq(plan.errors.length, 0, "errors");
  eq(plan.en.hero.title1, "Bare", "value");
});

check("missing sections are reported, not silently blanked", () => {
  const plan = planImport(JSON.stringify({ en: { hero: { title1: "Only hero" } } }));
  eq(plan.errors.length, 0, "errors");
  eq(plan.sections.en, 1, "sections");
  if (!plan.info.some((line) => line.includes("sections in the file"))) throw new Error("should say how many sections arrived");
});

/* --------------------------------------------------------------- refusal */

check("invalid JSON is an error and produces no payload", () => {
  const plan = planImport("{ en: oops }");
  eq(plan.errors.length, 1, "errors");
  if (plan.en !== undefined) throw new Error("must not produce a payload");
});

check("a file with no site keys is refused", () => {
  const plan = planImport(JSON.stringify({ message: "here you go" }));
  eq(plan.errors.length, 1, "errors");
});

check("an array is refused", () => {
  const plan = planImport(JSON.stringify([{ en: {} }]));
  eq(plan.errors.length, 1, "errors");
});

check("an empty file is refused", () => {
  eq(planImport("   ").errors.length, 1, "errors");
});

check("a file can rewrite an inner page, in both languages", () => {
  const next = {
    en: { pages: { pricing: { title: "New pricing page title" } } },
    am: { pages: { pricing: { title: "አዲስ የዋጋ ገጽ አርዕስት" } } },
  };
  const plan = planImport(JSON.stringify(next));
  eq(plan.errors.length, 0, "errors");
  if (!plan.changes.some((c) => c.lang === "en" && c.path.startsWith("pages.pricing"))) {
    throw new Error("the English page change should be listed");
  }
  if (!plan.changes.some((c) => c.lang === "am" && c.path.startsWith("pages.pricing"))) {
    throw new Error("the Amharic page change should be listed");
  }
  const en = plan.en;
  if (en.pages?.pricing?.title !== "New pricing page title") throw new Error("the page copy should be kept");
  // Whatever the model leaves out is simply absent from the payload; the site
  // layers it back over the bundled defaults, so nothing goes blank.
  if (en.pages?.pricing?.eyebrow !== undefined) throw new Error("fields the model left out must not be invented");
  const merged = mergeDoc(dict.en, en);
  if (!merged.pages.pricing.eyebrow) throw new Error("a page field left out falls back to the default");
  if (merged.pages.pricing.title !== "New pricing page title") throw new Error("the edited page field survives the merge");
  if (merged.pages["services/cms"].intro !== dict.en.pages["services/cms"].intro) throw new Error("other pages keep their copy");
});

/* ---------------------------------------------------------------- layout */

check("a string that grows a lot is flagged before publishing", () => {
  const next = { en: { cta: { title: "Start " + "now ".repeat(40) } } };
  const plan = planImport(JSON.stringify(next));
  if (!plan.warnings.some((w) => w.includes("cta.title"))) throw new Error("should warn about a long string");
});

check("an emptied string is flagged", () => {
  const plan = planImport(JSON.stringify({ en: { hero: { subtitle: "" } } }));
  if (!plan.warnings.some((w) => w.includes("hero.subtitle"))) throw new Error("should warn about a blank field");
});

check("a changed array length is flagged", () => {
  const next = { en: { why: { reasons: [{ title: "One", body: "x" }] } } };
  const plan = planImport(JSON.stringify(next));
  if (!plan.warnings.some((w) => w.includes("why.reasons"))) throw new Error("should mention the array length");
});

/* ----------------------------------------------------------------- prompt */

check("the prompt names every section and both languages", () => {
  const text = buildRewritePrompt({ en: dict.en, am: dict.am, brief: "Be warmer" });
  for (const key of Object.keys(dict.en)) {
    if (!text.includes(`\`${key}\``)) throw new Error(`prompt is missing the "${key}" section map line`);
  }
  if (!text.includes('"en"') || !text.includes('"am"')) throw new Error("prompt must ask for en and am");
  if (!text.includes("Be warmer")) throw new Error("prompt must carry the owner's brief");
  if (!text.includes(dict.en.hero.title1)) throw new Error("prompt must include the current text");
});

check("the short prompt still carries the map and the guard rails", () => {
  const text = buildShapePrompt();
  if (!text.includes("`hero`")) throw new Error("missing hero map line");
  if (!text.includes("Ge'ez")) throw new Error("missing the Amharic rule");
  if (buildShapePrompt().length >= buildRewritePrompt({ en: dict.en, am: dict.am }).length) throw new Error("short prompt should be shorter");
});

check("the downloadable skeleton round-trips", () => {
  const text = currentCopyFile(dict.en, dict.am);
  const plan = planImport(text);
  eq(plan.errors.length, 0, "errors");
  eq(plan.counts.en + plan.counts.am, 0, "nothing differs");
});

check("the diff is against the live text, not the bundled defaults", () => {
  const plan = planImport(JSON.stringify({ en: { hero: { title1: "Written yesterday" } } }), {
    en: { hero: { title1: "Written yesterday" } },
  });
  eq(plan.counts.en, 0, "same as live");
  const moved = planImport(JSON.stringify({ en: { hero: { title1: "Today" } } }), { en: { hero: { title1: "Yesterday" } } });
  eq(moved.counts.en, 1, "one change");
  eq(moved.changes[0].from, "Yesterday", "from the live value");
});

/* ---------------------------------------------------------------- output */

if (failures.length) {
  console.error(`\nimport: ${pass} passed, ${failures.length} failed`);
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  process.exit(1);
}
console.log(`import: ${pass}/${pass} passed`);
