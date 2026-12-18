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
      <stop stop-color="#f4662d" stop-opacity="0.3"/>
      <stop offset="1" stop-color="#f4662d" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#nightField)"/>
  <rect width="1200" height="630" fill="url(#emberGlow)"/>
  <g transform="translate(76 84)">
    <text x="0" y="64" font-family="Inter, Helvetica, Arial, sans-serif" font-size="30" font-weight="700" letter-spacing="6" fill="#fb8b4d">FIRSTFORM</text>
    <text x="0" y="196" font-family="Inter, Helvetica, Arial, sans-serif" font-size="74" font-weight="700" letter-spacing="-3.5" fill="#ffffff">Your business.</text>
    <text x="0" y="288" font-family="Inter, Helvetica, Arial, sans-serif" font-size="74" font-weight="700" letter-spacing="-3.5" fill="#ffffff">Online.</text>
    <text x="0" y="380" font-family="Inter, Helvetica, Arial, sans-serif" font-size="74" font-weight="700" letter-spacing="-3.5" fill="#fb8b4d">In 3 days.</text>
    <text x="0" y="452" font-family="Inter, Helvetica, Arial, sans-serif" font-size="22" font-weight="500" fill="#aab4cf">Websites, software and apps for</text>
    <text x="0" y="484" font-family="Inter, Helvetica, Arial, sans-serif" font-size="22" font-weight="500" fill="#aab4cf">Ethiopian businesses · Amharic + English</text>
    <text x="0" y="540" font-family="Inter, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="0.5" fill="#ffffff">firstform.pro.et</text>
  </g>
</svg>`;

const feather = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="630"><defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#141f38" stop-opacity="0.9"/><stop offset="0.55" stop-color="#141f38" stop-opacity="0.35"/><stop offset="1" stop-color="#141f38" stop-opacity="0"/></linearGradient></defs><rect width="240" height="630" fill="url(#f)"/></svg>`;

const droplet = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="165" viewBox="0 0 120 132">
  <defs>
    <linearGradient id="emberDrop" x1="0.15" y1="0.1" x2="0.85" y2="1">
      <stop offset="0" stop-color="#ff9a4d"/>
      <stop offset="0.45" stop-color="#f4662d"/>
      <stop offset="1" stop-color="#c2410c"/>
    </linearGradient>
  </defs>
  <path fill="url(#emberDrop)" d="M60 6C74.5 30.2 96 54.4 96 82a36 36 0 0 1-72 0C24 54.4 45.5 30.2 60 6Z"/>
  <ellipse cx="47" cy="72" rx="10.5" ry="16" fill="#fff" opacity="0.42" transform="rotate(-14 47 72)"/>
</svg>`;

await sharp({
  create: { width: 1200, height: 630, channels: 4, background: "#0d1526" },
})
  .composite([
    { input: Buffer.from(text), left: 0, top: 0 },
    { input: skyPane, left: 730, top: 0 },
    { input: Buffer.from(feather), left: 730, top: 0 },
    { input: Buffer.from(droplet), left: 975, top: 385 },
  ])
  .png({ compressionLevel: 9 })
  .toFile(resolve(root, "public/og-image.png"));
console.log("public/og-image.png");
