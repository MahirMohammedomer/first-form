/**
 * The social card every page shares: 1200×630, night navy + sunset sky.
 *
 *   node scripts/make-og.mjs
 */
import sharp from "sharp";
import { resolve, dirname } from "node:path";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// A window of dusk clouds on the right; the message sits on night navy on the left.
const sky = await readFile(resolve(root, "public/art/sky-dusk.jpg"));
const skyPane = await sharp(sky)
  .resize(470, 630, { cover: true, position: "centre" })
  .png()
  .toBuffer();

const text = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="nightField" x1="0" y1="0" x2="1" y2="0">
      <stop stop-color="#0d1526"/>
      <stop offset="1" stop-color="#182544"/>
    </linearGradient>
    <radialGradient id="emberGlow" cx="0.6" cy="0.1" r="0.6">
      <stop stop-color="#2f6bff" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#2f6bff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#nightField)"/>
  <rect width="1200" height="630" fill="url(#emberGlow)"/>
  <g transform="translate(76 84)">
    <text x="0" y="64" font-family="Inter, Helvetica, Arial, sans-serif" font-size="30" font-weight="700" letter-spacing="6" fill="#8ab0ff">FIRSTFORM</text>
    <text x="0" y="196" font-family="Inter, Helvetica, Arial, sans-serif" font-size="74" font-weight="700" letter-spacing="-3.5" fill="#ffffff">Your business.</text>
    <text x="0" y="288" font-family="Inter, Helvetica, Arial, sans-serif" font-size="74" font-weight="700" letter-spacing="-3.5" fill="#ffffff">Online.</text>
    <text x="0" y="380" font-family="Inter, Helvetica, Arial, sans-serif" font-size="74" font-weight="700" letter-spacing="-3.5" fill="#6ea0ff">In 3 days.</text>
    <text x="0" y="452" font-family="Inter, Helvetica, Arial, sans-serif" font-size="22" font-weight="500" fill="#aab4cf">Websites, software and apps for</text>
    <text x="0" y="484" font-family="Inter, Helvetica, Arial, sans-serif" font-size="22" font-weight="500" fill="#aab4cf">Ethiopian businesses · Amharic + English</text>
    <text x="0" y="532" font-family="Inter, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="0.5" fill="#ffffff">firstform.pro.et</text>
  </g>
</svg>`;

const feather = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="630"><defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#141f38" stop-opacity="0.9"/><stop offset="0.55" stop-color="#141f38" stop-opacity="0.35"/><stop offset="1" stop-color="#141f38" stop-opacity="0"/></linearGradient></defs><rect width="240" height="630" fill="url(#f)"/></svg>`;

const mark = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="ogTile" x1="0.12" y1="0.04" x2="0.9" y2="0.96">
      <stop offset="0" stop-color="#3d7bff"/>
      <stop offset="0.45" stop-color="#2f6bff"/>
      <stop offset="1" stop-color="#1743c4"/>
    </linearGradient>
    <linearGradient id="ogSheen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.35"/>
      <stop offset="0.18" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="url(#ogTile)"/>
  <rect width="64" height="64" rx="14" fill="url(#ogSheen)"/>
  <g fill="#ffffff">
    <path d="M18.5 15h27.6a2.6 2.6 0 0 1 1.9 4.4l-6.2 6.4a2.6 2.6 0 0 1-1.9 1H18.5a2.6 2.6 0 0 1-2.6-2.6V17.6a2.6 2.6 0 0 1 2.6-2.6z"/>
    <path d="M18.5 31h21.5a2.6 2.6 0 0 1 1.9 4.4l-6.2 6.4a2.6 2.6 0 0 1-1.9 1H18.5a2.6 2.6 0 0 1-2.6-2.6v-6.6a2.6 2.6 0 0 1 2.6-2.6z"/>
    <rect x="15.9" y="15" width="9.2" height="36.8" rx="3.2"/>
  </g>
</svg>`;

await sharp({
  create: { width: 1200, height: 630, channels: 4, background: "#0d1526" },
})
  .composite([
    { input: Buffer.from(text), left: 0, top: 0 },
    { input: skyPane, left: 730, top: 0 },
    { input: Buffer.from(feather), left: 730, top: 0 },
    { input: Buffer.from(mark), left: 985, top: 385 },
  ])
  .png({ compressionLevel: 9 })
  .toFile(resolve(root, "public/og-image.png"));
console.log("public/og-image.png");
