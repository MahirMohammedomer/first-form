/**
 * Project thumbnails, generated once and served from our own domain.
 *
 * Why: the work carousel used to ask a third-party service (WordPress mShots /
 * thum.io) to screenshot each client site on every visit. That meant extra DNS,
 * extra TLS handshakes, a slow first paint and a hard dependency on two
 * companies we do not control. Nothing about it was "real" to the visitor
 * either — the capture was often hours old.
 *
 * Now the site ships compressed WebP files:
 *
 *   public/shots/<id>-card.webp   640×400   (16:10, cards + work page)
 *   public/shots/<id>-tall.webp   720×900   (4:5,  home carousel)
 *
 * Drop a real screenshot in `shots-src/<id>.png` (or .jpg/.jpeg/.webp) and run
 * `npm run shots`: the file is cropped, compressed and exported under both
 * names. Without a source image the script draws a branded poster instead, so
 * the page still looks finished and loads instantly.
 *
 *   node scripts/make-shots.mjs
 */
import sharp from "sharp";
import { readFile, mkdir, readdir, writeFile } from "node:fs/promises";
import { resolve, dirname, join } from "node:path";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/shots");
const src = join(root, "shots-src");

/* ------------------------------------------------------------- the projects */
const i18n = await readFile(join(root, "src/i18n.ts"), "utf8");
const start = i18n.indexOf("export const PROJECTS");
const block = i18n.slice(start, start + 4000);
const projects = [...block.matchAll(/id:\s*"([^"]+)",\s*url:[^,]+,\s*name:\s*"([^"]+)"/g)].map(
  ([, id, name]) => ({ id, name }),
);

if (!projects.length) throw new Error("No projects found in src/i18n.ts");

/* ---------------------------------------------------------------- palettes */
const palettes = [
  { wash: ["#f6efe3", "#e8f0e0"], ink: "#101828", accent: ["#b9c9a4", "#8fae7a"] },
  { wash: ["#f2efe9", "#e9e4da"], ink: "#1b1a17", accent: ["#d8cbb6", "#b9a98e"] },
  { wash: ["#0d1330", "#1b2d6b"], ink: "#ffffff", accent: ["#c6ff3d", "#7ad1ff"], dark: true },
  { wash: ["#eef2ff", "#e6e9ff"], ink: "#141a3d", accent: ["#c7d2fe", "#8fb1ff"] },
  { wash: ["#fdf6e3", "#f7ecd2"], ink: "#241c0c", accent: ["#f2d59a", "#e6bd77"] },
  { wash: ["#eaf0f5", "#e2e9f0"], ink: "#122029", accent: ["#b9cfdd", "#8fb2c9"] },
  { wash: ["#f1f0ec", "#e7e6e1"], ink: "#171717", accent: ["#cfcabf", "#b3ada0"] },
];

const esc = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** A small, plausible page: chrome bar, status pill, headline, hero, two cards. */
function poster({ width, height, name, palette }) {
  const p = palette;
  const pad = Math.round(width * 0.055);
  const pageX = pad;
  const pageY = pad + Math.round(height * 0.03);
  const pageW = width - pad * 2;
  const pageH = height - pageY - pad;
  const chromeH = Math.round(pageH * 0.06);
  const top = pageY + chromeH;
  const bodyH = pageH - chromeH;
  const x = pageX + pad * 0.45;
  const inner = pageW - pad * 0.9;
  const ink = p.dark ? "#ffffff" : p.ink;
  const sof = (o) => (p.dark ? "#ffffff" : p.ink) + `" opacity="${o}`;

  const words = name.split(" ");
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(" ");
  const line2 = words.slice(mid).join(" ");
  const fontSize = Math.round(width * 0.072);

  const bar = (y, w, o) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${Math.max(5, Math.round(height * 0.011))}" rx="99" fill="${ink}" opacity="${o}"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="wash" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="${p.wash[0]}"/><stop offset="1" stop-color="${p.wash[1]}"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="${p.accent[0]}"/><stop offset="1" stop-color="${p.accent[1]}"/>
    </linearGradient>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#wash)"/>
  <circle cx="${width * 0.88}" cy="${height * 0.08}" r="${width * 0.24}" fill="${p.accent[1]}" opacity="0.16"/>

  <g>
    <rect x="${pageX}" y="${pageY}" width="${pageW}" height="${pageH}" rx="${Math.round(width * 0.028)}" fill="${p.dark ? "#0b0f1a" : "#ffffff"}"/>
    <rect x="${pageX}" y="${pageY}" width="${pageW}" height="${pageH}" rx="${Math.round(width * 0.028)}" fill="none" stroke="${ink}" stroke-opacity="0.08"/>

    <!-- browser chrome -->
    <g transform="translate(${x} ${pageY + chromeH * 0.55})">
      <circle cx="0" cy="0" r="${chromeH * 0.14}" fill="${ink}" opacity="0.18"/>
      <circle cx="${chromeH * 0.5}" cy="0" r="${chromeH * 0.14}" fill="${ink}" opacity="0.12"/>
      <circle cx="${chromeH}" cy="0" r="${chromeH * 0.14}" fill="${ink}" opacity="0.12"/>
      <rect x="${pageW * 0.3}" y="${-chromeH * 0.22}" width="${pageW * 0.4}" height="${chromeH * 0.44}" rx="99" fill="${ink}" opacity="0.06"/>
    </g>
    <line x1="${pageX}" y1="${top}" x2="${pageX + pageW}" y2="${top}" stroke="${ink}" stroke-opacity="0.08"/>

    <!-- status pill + nav -->
    <g transform="translate(${x} ${top + bodyH * 0.11})">
      <rect x="0" y="${-fontSize * 0.46}" width="${pageW * 0.235}" height="${fontSize * 0.72}" rx="99" fill="${ink}" opacity="${p.dark ? 0.14 : 0.07}"/>
      <circle cx="${fontSize * 0.42}" cy="${-fontSize * 0.1}" r="${fontSize * 0.11}" fill="#25d366"/>
      <text x="${fontSize * 0.78}" y="${-fontSize * 0.02}" font-family="Inter, Helvetica, Arial, sans-serif" font-size="${Math.round(fontSize * 0.26)}" font-weight="700" letter-spacing="1.2" fill="${ink}" opacity="0.6">LIVE SITE</text>
    </g>
    ${[0, 0.1, 0.2]
      .map(
        (t) =>
          `<rect x="${pageX + pageW * (0.62 + t)}" y="${top + bodyH * 0.085}" width="${pageW * 0.075}" height="${fontSize * 0.22}" rx="99" fill="${ink}" opacity="0.09"/>`,
      )
      .join("\n    ")}

    <!-- headline -->
    <text x="${x}" y="${top + bodyH * 0.36}" font-family="Inter, Helvetica, Arial, sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="-1.5" fill="${ink}">${esc(line1)}</text>
    ${line2 ? `<text x="${x}" y="${top + bodyH * 0.36 + fontSize * 1.12}" font-family="Inter, Helvetica, Arial, sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="-1.5" fill="${ink}">${esc(line2)}</text>` : ""}

    ${bar(top + bodyH * 0.5, inner * 0.36, 0.16)}
    ${bar(top + bodyH * 0.55, inner * 0.24, 0.09)}

    <!-- hero -->
    <rect x="${x}" y="${top + bodyH * 0.62}" width="${inner * 0.63}" height="${bodyH * 0.29}" rx="${width * 0.016}" fill="url(#accent)"/>
    <rect x="${x + inner * 0.68}" y="${top + bodyH * 0.62}" width="${inner * 0.32}" height="${bodyH * 0.135}" rx="${width * 0.014}" fill="${ink}" opacity="0.07"/>
    <rect x="${x + inner * 0.68}" y="${top + bodyH * 0.775}" width="${inner * 0.32}" height="${bodyH * 0.135}" rx="${width * 0.014}" fill="${ink}" opacity="0.05"/>
  </g>

  <text x="${width - pad}" y="${height - pad * 0.5}" text-anchor="end" font-family="Inter, Helvetica, Arial, sans-serif" font-size="${Math.round(width * 0.026)}" font-weight="600" fill="${ink}" opacity="0.4">firstform.pro.et</text>
</svg>`;
}

/* ------------------------------------------------------------------- render */
await mkdir(out, { recursive: true });

const sources = existsSync(src) ? await readdir(src) : [];
const findSource = (id) => sources.find((file) => file.match(new RegExp(`^${id}\\.(png|jpe?g|webp)$`, "i")));

const sizes = [
  { key: "card", width: 640, height: 400 },
  { key: "tall", width: 720, height: 900 },
];

let written = 0;
for (const [index, project] of projects.entries()) {
  const palette = palettes[index % palettes.length];
  const source = findSource(project.id);

  for (const size of sizes) {
    const target = join(out, `${project.id}-${size.key}.webp`);
    if (source) {
      await sharp(join(src, source))
        .resize(size.width, size.height, { fit: "cover", position: "top" })
        .webp({ quality: 74, effort: 5 })
        .toFile(target);
    } else {
      await sharp(Buffer.from(poster({ ...size, name: project.name, palette })))
        .webp({ quality: 80, effort: 5 })
        .toFile(target);
    }
    written += 1;
  }
}

await writeFile(join(out, "manifest.json"), JSON.stringify(projects.map((p) => p.id), null, 2));
console.log(`wrote ${written} webp files to public/shots (${projects.length} projects, ${sources.length} source screenshots)`);
