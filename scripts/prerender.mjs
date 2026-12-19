/**
 * Turns the built SPA into a real multi-page site:
 *
 *   dist/index.html                     English home
 *   dist/services/index.html            English services hub
 *   dist/services/cms/index.html        …one folder per route
 *   dist/am/services/cms/index.html     the Amharic mirror
 *   dist/404.html                       the not-found page (noindex)
 *   dist/sitemap.xml, dist/robots.txt
 *
 * Each file carries its own <title>, description, canonical, hreflang pair,
 * social card and JSON-LD (from src/lib/seo.ts) plus the fully rendered body, so
 * search engines and link-preview bots never need to run JavaScript.
 *
 *   node scripts/prerender.mjs
 */
import { build } from "esbuild";
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTES, withLang } from "../src/lib/routes.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE_URL = (process.env.VITE_SITE_URL || "https://firstform.pro.et").replace(/\/$/, "");
const LANGS = ["en", "am"];

/* ------------------------------------------------------------ build the SSR bundle */
const outfile = join(root, ".prerender", "entry.mjs");
await build({
  entryPoints: [join(root, "scripts/prerender-entry.tsx")],
  bundle: true,
  format: "esm",
  platform: "node",
  target: "node20",
  outfile,
  jsx: "automatic",
  external: ["react", "react-dom", "react-dom/server"],
  define: { "import.meta.env": "{}", "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
});

const { render } = await import(`${outfile}?t=${Date.now()}`);

/* ------------------------------------------------------------------- templates */
const template = await readFile(join(dist, "index.html"), "utf8");

function htmlFor(path, head, body, lang) {
  const html = template
    .replace(/<!-- ff-seo:start -->[\s\S]*?<!-- ff-seo:end -->/, `<!-- ff-seo:start -->\n    ${head}\n    <!-- ff-seo:end -->`)
    .replace('<html lang="en"', `<html lang="${lang}"`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  // The no-JavaScript summary in the template describes the home page; inner
  // pages carry their own real content, so they must not repeat it.
  if (path === "/") return html;
  const [headPart, bodyPart = ""] = html.split("<body>");
  return `${headPart}<body>${bodyPart.replace(/<noscript>[\s\S]*?<\/noscript>/g, "")}`;
}

async function writePage(path, html) {
  const dir = path === "/" ? dist : join(dist, path.replace(/^\//, ""));
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), html);
}

/* ------------------------------------------------------------------ every route */
let count = 0;
const failures = [];
const feedItems = [];
for (const base of ROUTES) {
  for (const lang of LANGS) {
    const path = withLang(base, lang);
    try {
      const { head, body, lang: renderedLang, title } = render(path);
      const html = htmlFor(path, head, body, renderedLang);
      await writePage(path, html);
      if (!html.includes(title)) failures.push(`${path}: title missing after write`);
      count += 1;
      if (lang === "en") {
        const description = head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
        feedItems.push({ path, title: title.replace(/&amp;/g, "&"), description });
      }
    } catch (error) {
      failures.push(`${path}: ${error.message}`);
    }
  }
}

/* -------------------------------------------------------------------- not found */
try {
  const { head, body, lang } = render("/this-page-does-not-exist");
  const html = htmlFor("/404", head, body, lang);
  await writeFile(join(dist, "404.html"), html);
  count += 1;
} catch (error) {
  failures.push(`404: ${error.message}`);
}

/* ------------------------------------------------------------- sitemap + robots */
const alternates = (base) =>
  LANGS.map((lang) => `    <xhtml:link rel="alternate" hreflang="${lang === "am" ? "am" : "en"}" href="${SITE_URL}${withLang(base, lang)}"/>`).join("\n") +
  `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${withLang(base, "en")}"/>`;

const BUILD_DATE = new Date();
const LASTMOD = BUILD_DATE.toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${ROUTES.flatMap((base) =>
  LANGS.map(
    (lang) => `  <url>
    <loc>${SITE_URL}${withLang(base, lang)}</loc>
${alternates(base)}
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${base === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${base === "/" ? "1.0" : base.startsWith("/services/") ? "0.8" : "0.7"}</priority>
  </url>`,
  ),
).join("\n")}
</urlset>
`;
await writeFile(join(dist, "sitemap.xml"), sitemap);

/* ------------------------------------------------------------------- RSS feed
   Publishing velocity made visible: every prerendered English page is a feed
   entry, so feed readers (and aggregators) see the site ship updates. */
const xmlEscape = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const RSS_DATE = BUILD_DATE.toUTCString();
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Firstform — Websites, software and apps for Ethiopian businesses</title>
    <link>${SITE_URL}/</link>
    <atom:link rel="self" href="${SITE_URL}/rss.xml" type="application/rss+xml" />
    <description>New and updated pages from the Firstform studio: services, work and answers for Ethiopian businesses.</description>
    <language>en</language>
    <lastBuildDate>${RSS_DATE}</lastBuildDate>
${feedItems
  .map(
    (item) => `    <item>
      <title>${xmlEscape(item.title)}</title>
      <link>${SITE_URL}${item.path}</link>
      <guid isPermaLink="true">${SITE_URL}${item.path}</guid>
      <description>${xmlEscape(item.description)}</description>
      <pubDate>${RSS_DATE}</pubDate>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;
await writeFile(join(dist, "rss.xml"), rss);

const robots = `# Firstform — ${SITE_URL}
User-agent: *
Allow: /
Disallow: /studio/
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`;
await writeFile(join(dist, "robots.txt"), robots);

await rm(outfile, { force: true });

console.log(`prerendered ${count} pages + sitemap.xml + robots.txt`);
if (failures.length) {
  console.error(failures.map((f) => `  ✗ ${f}`).join("\n"));
  process.exit(1);
}
