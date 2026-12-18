/**
 * Renders the whole app in a real DOM (happy-dom) against database-shaped data,
 * so the CMS merge, the public page, the reviews flow and the dashboard are all
 * exercised the way a browser would run them.
 *
 *   node scripts/test/render.test.mjs
 */
import { build } from "esbuild";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Window } from "happy-dom";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

/* ------------------------------------------------------------ environment */
const window = new Window({ url: "https://firstform.et/" });
globalThis.window = window;
globalThis.document = window.document;
Object.defineProperty(globalThis, "navigator", { value: window.navigator, configurable: true });
globalThis.localStorage = window.localStorage;
globalThis.HTMLElement = window.HTMLElement;
globalThis.HTMLTextAreaElement = window.HTMLTextAreaElement;
globalThis.Element = window.Element;
globalThis.Node = window.Node;
globalThis.Event = window.Event;
globalThis.CustomEvent = window.CustomEvent;
globalThis.getComputedStyle = window.getComputedStyle.bind(window);
globalThis.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 0);
globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
globalThis.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
};
globalThis.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
window.matchMedia = globalThis.matchMedia;
window.scrollTo = () => undefined;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
globalThis.fetch = async () => new Response(JSON.stringify({ ok: true }), { status: 200 });

/* ---------------------------------------------------------------- bundle */
const dir = await mkdtemp(join(tmpdir(), "ff-render-"));
const outfile = join(dir, "app.mjs");

await build({
  entryPoints: [resolve(root, "scripts/test/render-entry.tsx")],
  bundle: true,
  format: "esm",
  platform: "browser",
  outfile,
  jsx: "automatic",
  loader: { ".tsx": "tsx", ".ts": "ts" },
  define: {
    "import.meta.env.VITE_SUPABASE_URL": '"https://stub.supabase.co"',
    "import.meta.env.VITE_SUPABASE_ANON_KEY": '"stub-anon-key"',
    "import.meta.env.VITE_STUDIO_SUBMIT_URL": '""',
    "process.env.NODE_ENV": '"development"',
  },
  plugins: [
    {
      name: "stub-supabase",
      setup(buildApi) {
        buildApi.onResolve({ filter: /^\.{1,2}\/.*(?:\/)?supabase$/ }, () => ({
          path: resolve(root, "scripts/test/stub-supabase.ts"),
        }));
      },
    },
  ],
  logLevel: "warning",
});

const { mount, clickButton, clickButtonContaining, clickLink, typeIntoTextarea, ADMIN_PATH, isAdminLoginPath, isAdminPath } = await import(
  `file://${outfile}?t=${Date.now()}`
);

/* ----------------------------------------------------------------- checks */
const results = [];
function check(name, condition, detail = "") {
  results.push({ name, pass: Boolean(condition), detail });
  if (!condition) console.error(`  ✗ ${name}${detail ? ` — ${detail}` : ""}`);
}
function expectText(html, text, name) {
  check(name ?? `shows “${text}”`, html.includes(text), "not found in rendered HTML");
}
function expectAbsent(html, text, name) {
  check(name ?? `hides “${text}”`, !html.includes(text), "found in rendered HTML");
}

/* ---------------------------------------------------------- public site */
{
  const site = await mount("/", "en");
  const html = site.html();

  // copy comes from the database document, layered over the bundled defaults
  expectText(html, "Selam Furniture.", "hero title comes from the CMS document");
  expectText(html, "Edited in the dashboard", "hero badge comes from the CMS document");
  expectText(html, "Edited pricing headline", "pricing headline comes from the CMS document");
  expectText(html, "Words from our clients.", "reviews heading comes from the CMS document");

  // untouched copy still comes from the bundled defaults
  expectText(html, "Chat on WhatsApp", "untouched copy falls back to the bundled defaults");

  // records come from the tables
  expectText(html, "Is the prototype free?", "FAQ question comes from the faqs table");
  expectAbsent(html, "Hidden question", "invisible FAQ rows stay hidden");
  expectText(html, "Yes, completely.", "FAQ answer renders");
  expectText(html, "60k", "plan price renders");
  expectText(html, "Let's talk", "custom-quote plan renders its price text");
  expectText(html, "One page", "plan feature renders");

  // contact details come from settings
  expectText(html, "0911 000 111", "phone number comes from settings");

  // reviews: only approved ones, plus the public form
  expectText(html, "They delivered in three days and the site looks great.", "approved review is public");
  expectAbsent(html, "This review is waiting for approval.", "pending review stays hidden");
  expectText(html, "Write a review", "review form is offered");
  expectText(html, "Abebe Motors", "review business name renders");

  // hidden project + switched-off section
  expectAbsent(html, "Hidden Project", "invisible projects stay hidden");
  expectAbsent(html, "Why businesses choose Firstform.", "switched-off section is not rendered");

  // feature cards: artwork drawn in code, action label
  check("all eight cards draw their artwork", (html.match(/media-frame/g) ?? []).length >= 8);
  check("features run on a fading edge rail", (html.match(/edge-rail/g) ?? []).length >= 2);
  check("every feature card is in the rail", (html.match(/data-feature-card/g) ?? []).length === 8);
  check("features rail has next / prev controls", html.includes("More features") && html.includes("Previous features"));
  check("bilingual scene renders", html.includes("yourbusiness.et") || html.includes("Aa"));
  expectText(html, "Start your design", "feature card action label renders");
  check("works row exposes hover arrows", html.includes("Next project") && html.includes("Previous project"));
  check("works row has no hard fade strips", !html.includes("bg-gradient-to-r from-ink-50/70"));
  check("hero entrance flips its class on mount", html.includes("hero-ready"));
  check("footer band is not mask-cut", !html.includes("footer-art"));
  check("parallax layers mount", html.includes("ff-parallax"));
  check("night-navy footer band renders", html.includes("bg-night"));
  check("footer keeps the owner-upload wash hook", !html.includes("footer-watercolor.webp"));
  expectText(html, "Firstform", "footer wordmark renders");

  // structural sanity
  check("work section renders", html.includes('id="work"'));
  check("reviews section renders", html.includes('id="reviews"'));
  check("prototype form renders", html.includes('id="prototype"'));
  check("footer renders", html.includes("Designed &amp; built in Ethiopia."));
  check("whatsapp link uses the configured number", html.includes("wa.me/251911000111"));
  site.unmount();
}

/* ------------------------------------------------------------- Amharic UI */
{
  const site = await mount("/am/", "am");
  const html = site.html();
  expectText(html, "ሰላም ፈርኒቸር።", "Amharic document override renders");
  expectText(html, "ናሙናው ነጻ ነው?", "Amharic FAQ renders from the table");
  expectAbsent(html, "Edited in the dashboard", "Amharic page does not leak English CMS copy");
  site.unmount();
}

/* -------------------------------------------------------- multipage routing */
{
  const services = await mount("/services", "en");
  let html = services.html();
  expectText(html, "Websites, software and apps that actually run your business.", "services hub renders its own h1");
  expectText(html, 'href="/services/school-management-system"', "services hub links to every service page");
  check("services hub is indexable", !document.head.innerHTML.includes("noindex"));
  expectText(document.title, "Services —", "services hub sets its own title");
  services.unmount();

  const cms = await mount("/services/cms", "en");
  html = cms.html();
  expectText(html, "CMS development: a website you can change yourself", "service page renders its own copy");
  expectText(html, "Questions about this", "service page renders its FAQ");
  expectText(html, "Related services", "service page links to related services");
  check("service page canonical", document.head.innerHTML.includes('rel="canonical" href="https://firstform.pro.et/services/cms"'));
  check("service page hreflang pair", document.head.innerHTML.includes('hreflang="am" href="https://firstform.pro.et/am/services/cms"'));
  check("service page schema", document.head.innerHTML.includes('"@type":"Service"'));
  cms.unmount();

  const amh = await mount("/am/services/school-management-system", "am");
  html = amh.html();
  expectText(html, "የትምህርት ቤት አስተዳደር", "Amharic service page renders in Amharic");
  check("Amharic canonical", document.head.innerHTML.includes('href="https://firstform.pro.et/am/services/school-management-system"'));
  check("Amharic html lang", document.documentElement.lang === "am");
  amh.unmount();

  const rolldesk = await mount("/work/rolldesk", "en");
  html = rolldesk.html();
  expectText(html, "Rolldesk", "the Rolldesk case study renders");
  expectText(html, "Check-out in three taps", "the case study lists its features");
  expectText(html, "React Native", "the case study lists its stack");
  expectText(document.title, "Rolldesk", "the case study sets its own title");
  check("case study schema", document.head.innerHTML.includes('"@type":"MobileApplication"'));
  rolldesk.unmount();

  for (const [path, text] of [
    ["/pricing", "Edited pricing page title"],
    ["/about", "A small studio"],
    ["/faq", "The questions we get"],
    ["/contact", "Ask for your prototype."],
    ["/work", "Websites and apps, live right now."],
  ]) {
    const page = await mount(path, "en");
    expectText(page.html(), text, `${path} renders its own page`);
    page.unmount();
  }

  const unknown = await mount("/nope", "en");
  expectText(unknown.html(), "404", "unknown URLs still render the 404 page");
  check("404 is noindex", document.head.innerHTML.includes("noindex"));
  unknown.unmount();

  const nav = await mount("/", "en");
  const navigated = await clickLink("/services/cms");
  check("nav link navigates client-side", navigated && window.location.pathname === "/services/cms", window.location.pathname);
  expectText(nav.html(), "CMS development: a website you can change yourself", "the routed page renders after navigation");
  nav.unmount();
}

/* ---------------------------------------------------- editable inner pages */
{
  const pricing = await mount("/pricing", "en");
  expectText(pricing.html(), "Edited pricing page title", "the pricing page reads its copy from the document");
  pricing.unmount();

  const cmsPage = await mount("/services/cms", "en");
  expectText(cmsPage.html(), "Edited service intro in the dashboard", "a service page reads its intro from the document");
  cmsPage.unmount();

  const amPricing = await mount("/am/pricing", "am");
  expectAbsent(amPricing.html(), "Edited pricing page title", "the Amharic pricing page keeps its own copy");
  amPricing.unmount();

  const admin = await mount(ADMIN_PATH, "en");
  check("the text tab opens for pages", await clickButton("Text"));
  let html = admin.html();
  expectText(html, "Pages", "the dashboard lists the inner pages as a section");
  check("the pages section opens", await clickButtonContaining("Pages"));
  html = admin.html();
  expectText(html, "Case study · Rolldesk", "every page is reachable from the page picker");
  expectText(html, "Service · School management", "the service pages are in the picker");
  expectText(html, "Service · Mobile apps", "the mobile app page is in the picker");
  check("a page can be opened", await clickButton("Case study · Rolldesk"));
  html = admin.html();
  expectText(html, "/work/rolldesk", "the open page shows its own URL");
  expectText(html, "Eyebrow", "the open page shows its own fields");
  expectText(html, "Check-out in three taps", "the case study cards are editable field by field");
  admin.unmount();
}

/* ------------------------------------------------------- hidden admin path */
{
  const decoy = await mount("/admin", "en");
  const html = decoy.html();
  expectText(html, "404", "the old /admin URL shows a dead end");
  expectAbsent(html, "Prototype requests", "the old /admin URL never exposes the dashboard");
  decoy.unmount();
}

/* ---------------------------------------------------- routing predicates */
{
  check("secret sign-in path is recognised", isAdminLoginPath(`${ADMIN_PATH}/login`));
  check("the dashboard path opens the dashboard", isAdminPath(ADMIN_PATH) && !isAdminLoginPath(ADMIN_PATH));
  check("sub-pages stay inside the secret path", isAdminPath(`${ADMIN_PATH}/projects`));
  check("/admin is not an admin route", !isAdminPath("/admin") && !isAdminLoginPath("/admin/login"));
}

/* -------------------------------------------------------------- dashboard */
{
  const admin = await mount(ADMIN_PATH, "en");
  const html = admin.html();
  expectText(html, "Firstform dashboard", "dashboard shell renders");
  expectText(html, "Prototype requests", "inbox pane is the default tab");
  expectText(html, "Hanna Bakery", "submitted form appears in the inbox");
  expectText(html, "I need a website for my bakery.", "submitted message appears in the inbox");
  expectText(html, "0953 850 002", "submitted contact appears in the inbox");
  check("database status shown", html.includes("Database connected"));
  admin.unmount();
}

/* ------------------------------------------------------------------ drafts */
{
  const admin = await mount(ADMIN_PATH, "en");
  let html = admin.html();
  expectText(html, "Draft · 1", "the sidebar counts the staged draft");
  expectText(html, "Review &amp; publish", "the draft card offers a publish step");

  check("the text tab opens", await clickButton("Text"));
  html = admin.html();
  expectText(html, "Staged headline, not live.", "the editor seeds from the saved draft");
  expectText(html, "Save draft", "editors stage changes instead of publishing on save");
  expectText(html, "Draft saved · not live", "the editor says the draft is not live yet");

  // publishing: dialog -> confirm, then the live copy changes
  check("the publish dialog opens", await clickButton("Publish 1"));
  check("publishing runs", await clickButton("Publish 1 change"));
  html = admin.html();
  expectText(html, "the live site is updated", "publishing confirms on screen");
  expectAbsent(html, "Draft · 1", "the draft is cleared once it is live");
  admin.unmount();

  const site = await mount("/", "en");
  expectText(site.html(), "Staged headline, not live.", "publishing the draft changes the live page");
  site.unmount();
}

/* ------------------------------------------------------------- AI import */
{
  const admin = await mount(ADMIN_PATH, "en");
  check("the AI import tab opens", await clickButton("AI import"));
  let html = admin.html();
  expectText(html, "Rewrite the whole site from one JSON file", "the import pane explains the job");
  expectText(html, "Copy the prompt", "the prompt can be copied from inside the dashboard");
  expectText(html, "Download current text (.json)", "the current text can be downloaded as a skeleton");
  expectText(html, "The current English copy", "the prompt carries the English text");
  expectText(html, "The current Amharic copy", "the prompt carries the Amharic text");
  check("the prompt insists on real Amharic", html.includes("Ge\u0027ez"));
  expectText(html, "Choose a file", "a file picker is offered");

  // paste a valid answer: the pane counts the changes before writing anything
  const good = JSON.stringify({ en: { hero: { title1: "Selam Furniture.", subtitle: "A sharper line." } } });
  check("a JSON answer can be pasted", await typeIntoTextarea("{", good));
  check("the paste is checked", await clickButton("Check this JSON"));
  html = admin.html();
  expectText(html, "Here is what will change", "a valid answer is previewed");
  check("the preview counts the change", /English/.test(html) && /Here is what will change/.test(html));
  expectText(html, "Stage these changes", "nothing is written until the owner stages it");
  expectAbsent(html, "Publish now", "publishing is a second, deliberate step");

  // a broken answer is refused, and still nothing is written
  check("the paste box takes a second answer", await typeIntoTextarea("{", "{ en: oops }"));
  check("the broken answer is checked", await clickButton("Check this JSON"));
  html = admin.html();
  expectText(html, "That file cannot be used yet", "invalid JSON is caught");
  expectAbsent(html, "Stage these changes", "an invalid file cannot be staged");
  admin.unmount();
}

/* ------------------------------------------------------- service page heroes */
{
  const school = await mount("/services/school-management-system", "en");
  const html = school.html();
  expectText(html, "Grade 8A", "the school page hero draws a class register");
  expectText(html, "present today", "the register counts attendance");
  expectAbsent(html, "SSL certificate", "the school page no longer shows the feature-card artwork");
  school.unmount();

  const shop = await mount("/services/ecommerce-websites", "en");
  expectText(shop.html(), "Pay with Telebirr", "the e-commerce page hero draws a checkout");
  shop.unmount();

  const cms = await mount("/services/cms", "en");
  const cmsHtml = cms.html();
  expectText(cmsHtml, "Inside the dashboard", "an uploaded page photo wins over the drawing");
  check("the uploaded page photo is used as an image", /uploads\/cms-hero\.webp/.test(cmsHtml));
  expectAbsent(cmsHtml, "Changed 2 min ago", "the drawing is not rendered behind the photo");
  cms.unmount();

  const roll = await mount("/work/rolldesk", "en");
  expectText(roll.html(), "Skate 08", "the Rolldesk case study shows the rental screen");
  roll.unmount();
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} render checks passed`);
if (failed.length) {
  console.error(`\n${failed.length} FAILED:`);
  for (const f of failed) console.error(` - ${f.name}${f.detail ? ` (${f.detail})` : ""}`);
  process.exit(1);
}
console.log("the site and the dashboard render correctly against CMS data.");
process.exit(0); // the DOM keeps a few timers alive; exit once the report is out
