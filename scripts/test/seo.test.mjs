/**
 * Checks the built, prerendered site the way a search engine sees it: every URL
 * is its own HTML file with its own title, description, canonical, hreflang
 * pair, JSON-LD and body content, and nothing is a duplicate.
 *
 *   npm run build && node scripts/test/seo.test.mjs
 */
import { readFile, access } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const dist = join(root, "dist");
const SITE = "https://firstform.pro.et";

const ROUTES = [
  "/",
  "/services",
  "/services/business-websites",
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

const exists = async (path) => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

if (!(await exists(join(dist, "index.html")))) {
  console.log("dist/ is missing — run `npm run build` first. Skipping.\n");
  process.exit(0);
}

let pass = 0;
const fails = [];
const check = (name, ok, detail = "") => {
  if (ok) pass += 1;
  else fails.push(`${name}${detail ? ` — ${detail}` : ""}`);
};

const urls = ROUTES.flatMap((path) => [path, path === "/" ? "/am" : `/am${path}`]);
const titles = new Map();
const descriptions = new Map();

for (const url of urls) {
  const file = url === "/" || url === "/am" ? join(dist, url.replace(/^\//, ""), "index.html") : join(dist, url.slice(1), "index.html");
  if (!(await exists(file))) {
    check(`page exists: ${url}`, false, file);
    continue;
  }
  const html = await readFile(file, "utf8");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  const h1s = html.match(/<h1[\s>]/g) ?? [];
  const jsonLd = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1];

  check(`title: ${url}`, title.length >= 20 && title.length <= 75, `${title.length} chars`);
  check(`description: ${url}`, description.length >= 60 && description.length <= 220, `${description.length} chars`);
  check(`canonical: ${url}`, canonical === `${SITE}${url}`, canonical);
  check(`hreflang pair: ${url}`, html.includes('hreflang="en"') && html.includes('hreflang="am"') && html.includes('hreflang="x-default"'));
  check(`one h1: ${url}`, h1s.length === 1, `${h1s.length} found`);
  check(`body content: ${url}`, (html.split("<body>")[1]?.length ?? 0) > 8000, "too little HTML");
  check(`json-ld parses: ${url}`, Boolean(jsonLd) && (() => {
    try {
      JSON.parse(jsonLd);
      return true;
    } catch {
      return false;
    }
  })());
  check(`lang attribute: ${url}`, html.includes(url.startsWith("/am") ? '<html lang="am"' : '<html lang="en"'));
  check(`no duplicate home copy: ${url}`, url === "/" || !html.includes("Websites for Ethiopian businesses"));

  const key = title.trim();
  check(`unique title: ${url}`, !titles.has(key), `same as ${titles.get(key)}`);
  titles.set(key, url);
  const dkey = description.trim();
  check(`unique description: ${url}`, !descriptions.has(dkey));
  descriptions.set(dkey, url);
}

/* ------------------------------------------------------- sitemap and robots */
const sitemap = await readFile(join(dist, "sitemap.xml"), "utf8");
check("sitemap lists every url", urls.every((url) => sitemap.includes(`<loc>${SITE}${url}</loc>`)));
check("sitemap declares hreflang", sitemap.includes('hreflang="am"') && sitemap.includes("x-default"));

const robots = await readFile(join(dist, "robots.txt"), "utf8");
check("robots disallows the dashboard", /Disallow: \/studio\//.test(robots));
check("robots points at the sitemap", robots.includes(`Sitemap: ${SITE}/sitemap.xml`));

const notFound = await readFile(join(dist, "404.html"), "utf8");
check("404 is noindex", notFound.includes('content="noindex, follow"'));

/* ----------------------------------------------------------------- structured data */
const cms = await readFile(join(dist, "services/cms/index.html"), "utf8");
check("service pages declare a Service", cms.includes('"@type":"Service"'));
check("service pages declare their FAQ", cms.includes('"@type":"FAQPage"'));
check("service pages declare a breadcrumb trail", cms.includes('"@type":"BreadcrumbList"'));
const rolldesk = await readFile(join(dist, "work/rolldesk/index.html"), "utf8");
check("rolldesk declares a MobileApplication", rolldesk.includes('"@type":"MobileApplication"'));
const home = await readFile(join(dist, "index.html"), "utf8");
check("home declares the organization", home.includes('"@type":"Organization"'));
check("home declares the business", home.includes('"@type":"ProfessionalService"'));

console.log(`\n${pass}/${pass + fails.length} SEO checks passed`);
if (fails.length) {
  console.log(fails.map((f) => `  ✗ ${f}`).join("\n"));
  process.exit(1);
}
