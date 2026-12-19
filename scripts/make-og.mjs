/**
 * The social card every page shares: 1200×630, brand cream, one sentence.
 *
 *   node scripts/make-og.mjs
 */
import sharp from "sharp";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="wash" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#f8f7f1"/>
      <stop offset="1" stop-color="#eef2ff"/>
    </linearGradient>
    <radialGradient id="warm" cx="0.82" cy="0.18" r="0.6">
      <stop stop-color="#ffd9a8" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#ffd9a8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="cool" cx="0.08" cy="0.9" r="0.55">
      <stop stop-color="#b9d2ff" stop-opacity="0.65"/>
      <stop offset="1" stop-color="#b9d2ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#wash)"/>
  <rect width="1200" height="630" fill="url(#warm)"/>
  <rect width="1200" height="630" fill="url(#cool)"/>

  <g transform="translate(72 96)">
    <text x="0" y="86" font-family="Inter, Helvetica, Arial, sans-serif" font-size="84" font-weight="700" letter-spacing="-3" fill="#080d1b">First<tspan fill="#0878ed">form</tspan></text>
    <text x="0" y="196" font-family="Inter, Helvetica, Arial, sans-serif" font-size="34" font-weight="500" fill="#3b4356">Websites, software and apps</text>
    <text x="0" y="242" font-family="Inter, Helvetica, Arial, sans-serif" font-size="34" font-weight="500" fill="#3b4356">for Ethiopian businesses.</text>
    <text x="0" y="330" font-family="Inter, Helvetica, Arial, sans-serif" font-size="25" font-weight="600" fill="#0878ed">Free prototype · Live in 3 days · Amharic + English</text>
    <text x="0" y="430" font-family="Inter, Helvetica, Arial, sans-serif" font-size="24" font-weight="600" fill="#6b7280">firstform.pro.et</text>
  </g>

  <g transform="translate(905 400)" opacity="0.97">
    <defs>
      <linearGradient id="ogUpper" x1="0" y1="0" x2="0.9" y2="1"><stop stop-color="#50c8ff"/><stop offset="1" stop-color="#0878ed"/></linearGradient>
      <linearGradient id="ogLower" x1="0.75" y1="0" x2="0.15" y2="1"><stop stop-color="#0878ff"/><stop offset="1" stop-color="#1511d8"/></linearGradient>
    </defs>
    <rect x="0" y="0" width="150" height="150" rx="34" fill="#0a1128"/>
    <g transform="translate(26 26) scale(1.36)">
      <path fill="url(#ogUpper)" d="M5 29 C6 16 12 7 23 6 C30 5 43 8 64 8 C62 15 58 20 51 21 L24 20 C19 20 18 22 17 26 C12 25 8 27 5 29 Z"/>
      <path fill="url(#ogLower)" d="M5 43 C7 34 14 28 23 28 C32 28 43 30 56 30 C54 38 50 43 43 43 L25 42 C20 42 18 44 18 48 L18 51 C17 58 12 63 5 65 Z"/>
    </g>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(resolve(root, "public/og-image.png"));
console.log("public/og-image.png");
