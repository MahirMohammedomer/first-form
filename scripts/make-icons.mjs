/**
 * Rasterises the brand marks into the PNG sizes browsers and phones ask for.
 *
 *   node scripts/make-icons.mjs
 *
 * The tab favicon stays a transparent SVG (`/favicon.svg`); these PNGs are
 * fallbacks for browsers without SVG icons, plus the opaque tiles that iOS and
 * Android need (neither supports a transparent home-screen icon).
 */
import sharp from "sharp";
import { readFile } from "node:fs/promises";

const mark = await readFile("public/favicon.svg");
const small = await readFile("public/favicon-solid.svg");
const tile = await readFile("public/icon-tile.svg");

const jobs = [
  // Tab icons are ~16–20 px, so they use the flat single-colour mark.
  { src: small, out: "public/favicon-32.png", size: 32, bg: null },
  { src: mark, out: "public/favicon-192.png", size: 192, bg: null },
  { src: tile, out: "public/apple-touch-icon.png", size: 180, bg: null },
  { src: tile, out: "public/icon-192.png", size: 192, bg: null },
  { src: tile, out: "public/icon-512.png", size: 512, bg: null },
];

for (const job of jobs) {
  let img = sharp(job.src, { density: 600 }).resize(job.size, job.size, {
    fit: "contain",
    background: job.bg ?? { r: 0, g: 0, b: 0, alpha: 0 },
  });
  img = job.bg ? img.flatten({ background: job.bg }) : img;
  await img.png({ compressionLevel: 9 }).toFile(job.out);
  console.log(`wrote ${job.out}`);
}
