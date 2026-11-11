/**
 * Unit tests for the layer that decides what visitors read:
 * database document over bundled defaults.
 *
 *   node scripts/test/merge.test.mjs
 */
import { build } from "esbuild";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const dir = await mkdtemp(join(tmpdir(), "ff-merge-"));
const outfile = join(dir, "cms.mjs");

await build({
  entryPoints: [resolve(root, "src/lib/cms.ts")],
  bundle: true,
  format: "esm",
  platform: "neutral",
  outfile,
  logLevel: "warning",
});

const cms = await import(`file://${outfile}?t=${Date.now()}`);
const { dict } = await import("file://" + join(dir, "cms.mjs")); // re-import keeps types out of the way
void dict;

const results = [];
const check = (name, condition, detail = "") => {
  results.push({ name, pass: Boolean(condition), detail });
  if (!condition) console.error(`  ✗ ${name}${detail ? ` — ${detail}` : ""}`);
};

const base = {
  hero: { title1: "Your business.", subtitle: "Short", stats: [{ value: "3", label: "days" }, { value: "1", label: "day" }] },
  pricing: { title: "One price.", plans: [{ name: "A" }, { name: "B" }] },
  proof: { items: ["One", "Two"] },
};

// untouched document → untouched copy
{
  const merged = cms.mergeDoc(base, {});
  check("empty document keeps the defaults", JSON.stringify(merged) === JSON.stringify(base));
}

// partial document → only those keys change
{
  const merged = cms.mergeDoc(base, { hero: { title1: "Selam." } });
  check("edited key wins", merged.hero.title1 === "Selam.");
  check("sibling keys survive", merged.hero.subtitle === "Short");
  check("unrelated sections survive", merged.pricing.title === "One price.");
}

// an explicit empty string is respected (the owner emptied the field)
{
  const merged = cms.mergeDoc(base, { hero: { subtitle: "" } });
  check("empty string is respected", merged.hero.subtitle === "");
}

// arrays replace wholesale, and blank entries disappear
{
  const merged = cms.mergeDoc(base, { proof: { items: ["Only", "", "  "] } });
  check("array replaces wholesale", merged.proof.items.length === 1, JSON.stringify(merged.proof.items));
  check("blank array entries dropped", merged.proof.items[0] === "Only");
}

// an empty array is an intentional "remove everything"
{
  const merged = cms.mergeDoc(base, { proof: { items: [] } });
  check("empty array clears the list", merged.proof.items.length === 0);
}

// arrays of objects keep working, including edits inside an item
{
  const merged = cms.mergeDoc(base, { hero: { stats: [{ value: "3", label: "days left" }, { value: "1", label: "day" }] } });
  check("object array item edited", merged.hero.stats[0].label === "days left");
  check("second item preserved", merged.hero.stats[1].value === "1");
}

// array of fully blank objects is treated as removed
{
  const merged = cms.mergeDoc(base, { hero: { stats: [{}, { value: "", label: "" }] } });
  check("blank objects dropped", merged.hero.stats.length === 0);
}

// wrong types never corrupt the tree
{
  const merged = cms.mergeDoc(base, { hero: { title1: 42 }, pricing: "nonsense" });
  check("wrong scalar type ignored", merged.hero.title1 === "Your business.");
  check("wrong object type ignored", merged.pricing.title === "One price.");
}

// null/undefined values do not erase copy
{
  const merged = cms.mergeDoc(base, { hero: { title1: null, subtitle: undefined } });
  check("null ignored", merged.hero.title1 === "Your business.");
  check("undefined ignored", merged.hero.subtitle === "Short");
}

// config merging keeps every nested default
{
  const config = cms.mergeConfig(cms.DEFAULT_CONFIG, { contact: { phoneDisplay: "0911" }, sections: { faq: false } });
  check("contact override applies", config.contact.phoneDisplay === "0911");
  check("other contact fields survive", config.contact.telegramHandle === "@mahir_7219");
  check("section switch applies", config.sections.faq === false);
  check("other sections stay on", config.sections.pricing === true);
  check("unrelated config survives", config.reviews.enabled === true);
}

// section helper
{
  check("sectionOn default true", cms.sectionOn(cms.DEFAULT_CONFIG, "faq") === true);
  check("sectionOn respects off", cms.sectionOn({ ...cms.DEFAULT_CONFIG, sections: { faq: false } }, "faq") === false);
}

// bundled records are well formed
{
  const projects = cms.defaultProjects();
  const packages = cms.defaultPackages();
  const faqs = cms.defaultFaqs();
  check("projects exist", projects.length === 6, String(projects.length));
  check("projects have both languages", projects.every((p) => p.name_en && p.name_am && p.description_am));
  check("plans exist", packages.length === 3, String(packages.length));
  check("plan ids are slugs", packages.every((p) => /^[a-z0-9-]+$/.test(p.id)), packages.map((p) => p.id).join(","));
  check("faq ids are uuids", faqs.every((f) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-8[0-9a-f]{3}-[0-9a-f]{12}$/.test(f.id)), faqs.map((f) => f.id).join(","));
  check("faqs are translated", faqs.every((f) => f.question_am && f.answer_am));
}

// localization helpers
{
  const row = { name_en: "Selam", name_am: "", question_en: "Q", question_am: "ጥ" };
  check("localized prefers the language", cms.localized(row, "question", "am") === "ጥ");
  check("localized falls back to English", cms.localized(row, "name", "am") === "Selam");
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} merge checks passed`);
if (failed.length) {
  console.error(`\n${failed.length} FAILED:`);
  for (const f of failed) console.error(` - ${f.name}${f.detail ? ` (${f.detail})` : ""}`);
  process.exit(1);
}
console.log("content merging behaves correctly.");
process.exit(0); // the DOM keeps a few timers alive; exit once the report is out
