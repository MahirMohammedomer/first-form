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

  <g transform="translate(905 400)" opacity="0.9">
    <rect x="0" y="0" width="150" height="150" rx="38" fill="#080d1b"/>
    <path d="M38 62 C40 44 48 34 62 33 C72 32 88 36 112 36 C109 45 104 51 95 52 L64 51 C58 51 57 54 56 58 C50 56 44 58 38 62 Z" fill="#50c8ff"/>
    <path d="M38 78 C41 67 49 60 61 60 C72 60 86 63 101 63 C99 72 94 78 86 78 L65 77 C59 77 57 80 57 85 L57 89 C56 97 50 103 38 106 Z" fill="#ffffff"/>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(resolve(root, "public/og-image.png"));
console.log("public/og-image.png");
