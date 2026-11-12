# Firstform

Bilingual (English / አማርኛ) marketing site for **Firstform**, a web-design studio in Addis Ababa, with a
database-backed CMS and a private dashboard where the owner edits **every word, every image, every
translation**, reads the prototype requests and approves customer reviews.

Built with React 19, Vite 7, Tailwind 4 and Supabase (Postgres + Auth + Storage + one Edge Function).
The production build ships hashed, cacheable assets — a small `index.html`, one stylesheet and
three scripts. The dashboard is its own lazy chunk, and the Supabase client is fetched only after
the page has painted, so a visitor's first download is roughly **135 kB gzipped** instead of 210.
`npm run build:single` still produces the old one-document build for hosts that only serve HTML.

---

## 1. Run it

```bash
npm install
cp .env.example .env.local     # then paste your Supabase project URL + anon key
npm run dev                    # http://localhost:5173
```

| Variable | Where to find it | Notes |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Supabase → Project Settings → API | e.g. `https://<ref>.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Supabase → Project Settings → API → `anon` / publishable | safe to ship in the browser; RLS is what protects the data |
| `VITE_STUDIO_SUBMIT_URL` | optional | defaults to `<url>/functions/v1/studio-submit` |

Without `.env.local` the site still runs: it renders the bundled defaults in `src/i18n.ts` and the
dashboard shows “Database not configured”.

```bash
npm run build      # 26 prerendered pages + sitemap.xml + robots.txt in dist/
npm run build:vite # assets only (no prerender) — used by the tests
npm run build:single  # optional: one self-contained index.html
npm run icons      # regenerate favicon + home-screen PNGs from public/*.svg
npm run og         # regenerate public/og-image.png (1200 × 630 social card)
npm run preview    # serve the built files
npm test           # 180 checks: edge function, content merge, full render, design lint
npm run test:seo   # 297 checks on the built HTML (run after `npm run build`)
npm run seed       # regenerate supabase/seed/records.sql from the bundled copy
```

## 2. Pages

The site is multipage. Every route below is a real URL with its own `<title>`, description,
canonical, `hreflang` pair and JSON-LD, prerendered to static HTML at build time (`scripts/prerender.mjs`).
The Amharic mirror is the same path under `/am`.

| Route | What it is |
| --- | --- |
| `/` | hub: hero, proof, live projects, the five services, features, process, reviews, pricing, FAQ, prototype form |
| `/services` | the services index |
| `/services/business-websites` | business & brochure websites — “free sample website” intent |
| `/services/custom-software` | custom software, internal tools, integrations |
| `/services/cms` | content management — edit the site without a developer |
| `/services/school-management-system` | students, marks, fees, attendance |
| `/services/mobile-apps` | iOS/Android apps (with the Rolldesk case study) |
| `/work` | live client projects + Rolldesk |
| `/work/rolldesk` | the Rolldesk app case study |
| `/pricing` | plans, comparison table, what moves the price |
| `/about` | the studio, in plain words |
| `/faq` | the questions, answered |
| `/contact` | prototype request form + direct channels |
| `/am/...` | the Amharic version of any of the above |
| `/studio/8f3c2a91d7` | owner sign-in (the path is set by `VITE_ADMIN_PATH`); everything else 404s |

The route map lives in `src/lib/routes.ts` (one list drives the router, the sitemap and the tests),
the page copy in `src/content/services.ts` and `src/content/caseStudy.ts`, and the head data in
`src/lib/seo.ts`. Home sections can still be switched off in **Settings**; their copy lives in **Pages**.

`npm run build` runs Vite and then `scripts/prerender.mjs`, which renders each route with
`react-dom/server` into `dist/<route>/index.html` (plus `dist/404.html`, a sitemap with `hreflang`
alternates, and `robots.txt`). The browser mounts the same components over that HTML, so navigation
stays instant and the first view — and every crawler — gets the complete page.

## 3. Artwork & motion

The eight feature cards each carry a purpose-drawn illustration in
`public/features/*.webp` (1100 × 600, ~145 kB for all eight, lazy-loaded), in the
same warm-paper / sage product-render style, with the card action label coming
from `features.cardCta` (editable in the dashboard like any other copy).

Scroll parallax lives in `src/lib/parallax.ts`: a single passive scroll listener
feeds one rAF tick that writes `--ff-px` / `--ff-py` on every registered layer
(`.ff-parallax` in `index.css`). Layers today: the features section (two drifting
light washes sideways, a ghost wordmark behind the cards, and each card's artwork
drifting at its own speed inside its frame), hero background wash (30px), hero
device shot (46px), project row (16px), pricing and process glows, the prototype
form glow, the CTA panel, the footer watercolour (34px) and its wordmark (14px).
It is disabled automatically under `prefers-reduced-motion` and on lite devices.

## 4. The dashboard

Sign in at the private dashboard URL — `/studio/8f3c2a91d7` by default, or whatever
`VITE_ADMIN_PATH` is set to — with an account that exists in `auth.users` **and** in `public.admins`
(see §6). The shell is a light sidebar (a scrollable pill row on phones) with the page title, the
database status and the draft count always in the same place. Sections:

- **Prototype requests** — every submission from the site form: name, business, contact, package,
  message, when it arrived, and a status (`new → read → replied → archived`) plus a private note.
  Search, filter by status, open the WhatsApp/Telegram/phone/mail link in one click.
- **Reviews** — pending reviews first, with the star rating and the customer's own words. Approve
  (it appears on the site immediately), reject, or delete. Nothing a visitor writes is public until
  it is approved here.
- **Text** — the copy editor. Pick a language (English / Amharic) and a section; every heading,
  paragraph, button label, stat, feature, step, FAQ entry and price string is editable. Search any
  word, see a read-only preview of the section as a visitor reads it, and reset one section or a
  whole language. Blank fields fall back to the bundled default.
- **Images** — hero image, footer image, logo, favicon, plus project screenshots, each with separate
  English and Amharic alt text. Upload replaces the file in the public `site-images` bucket.
- **Projects / Plans / FAQ** — add, edit, hide, reorder and delete the record-backed content, in both
  languages.
- **Settings** — phone, WhatsApp, Telegram, email, address, working hours, the offer bar
  (copy, code, deadline), section switches, and the review section's behaviour.

### Drafts

Text, Images and Settings never write to the live tables directly. Saving stores the payload in
`cms_drafts` — a table the public site does not read — so the website keeps showing the published
version while a half-finished edit waits. The sidebar shows how many changes are staged; **Review &
publish** lists them and, on confirm, copies each payload into `site_docs` / `site_images` /
`site_config` and clears the row. **Discard** throws a draft away and the editor reloads the live
copy. Projects, Plans and FAQ save immediately (their `visible` switch is the way to keep one hidden
until it is ready).

Published changes reach visitors on the next page load without a redeploy.

## 5. Database

Migrations live in `supabase/migrations/` and are already applied to the project:

| Table | Purpose |
| --- | --- |
| `site_docs(lang, doc jsonb)` | the editable copy for one language, nested per section |
| `site_config(id = 1, config jsonb)` | contact details, offer, section switches, review settings |
| `site_images(key, url, alt_en, alt_am)` | hero, footer, logo, favicon + per-project screenshots |
| `cms_drafts(id, entity, record_key, payload)` | staged edits for Text / Images / Settings — never read by the public site |
| `projects`, `packages`, `faqs` | record-backed content (bilingual columns, `visible`, `sort_order`) |
| `reviews` | customer reviews, `status = pending \| approved \| rejected` |
| `inquiries` | prototype requests from the site form |
| `admins(user_id)` | the owner allow-list |
| `submission_limits` | per-IP rate limiting for the public form |

Row level security: anyone can read published rows, approved reviews and the site copy; only rows in
`admins` can read the inbox or write anything. The `anon` role holds `select` and nothing else
(`20261111150000_harden_anon_grants.sql`). Storage bucket `site-images` is public-read, 5 MB limit,
png/jpeg/webp/avif/svg.

`supabase/seed/records.sql` contains the current copy as SQL (generated by `npm run seed`); the live
project was seeded from it.

### Forms

The public form and the review form never touch the tables directly. They POST to the
`studio-submit` Edge Function (`verify_jwt: false`), which validates the payload, enforces the
honeypot, size cap and rate limit, and inserts with the service role. Errors are generic on purpose;
CORS allows `firstform.et`, `*.vercel.app` and preview hosts.

```bash
supabase functions deploy studio-submit --no-verify-jwt   # after editing it
node scripts/test/edge.test.mjs                           # 36 checks, no network needed
```

## 6. Tests

```bash
npm test          # all three suites
```

- `scripts/test/edge.test.mjs` — bundles the real edge function, stubs `Deno` and `fetch`, and checks
  validation, consent, honeypot, CORS, size limits and rate limiting (36 checks).
- `scripts/test/merge.test.mjs` — the “database over defaults” merge: partial documents, emptied
  fields, arrays, blank rows, wrong types, config merging (30 checks).
- `scripts/test/render.test.mjs` — mounts the real app in happy-dom against database-shaped fixtures
  (`scripts/test/stub-supabase.ts`) and asserts what a visitor and the owner actually see: CMS copy,
  hidden rows, approved-only reviews, the custom-quote plan, a switched-off section, the Amharic page
  the dashboard inbox and the draft → publish round trip (62 checks).
- `scripts/test/design.test.mjs` — a design lint: every colour token exists, every `group-hover/x:`
  has its `group/x` marker, no giant blur filters, the hero is gated, the admin path is unguessable,
  unknown URLs fall through to the 404 (25 checks).
- `scripts/test/seo.test.mjs` — reads the built `dist/` the way a crawler does: every route (EN and
  AM) has a unique title and description, a self-referencing canonical, an `hreflang` pair, exactly
  one `<h1>`, real body content, valid JSON-LD, and the sitemap lists them all (297 checks, run it
  after `npm run build`).

## 7. Owner account

The dashboard trusts `public.admins`, not “any logged-in user”. To add an owner:

1. Supabase → Authentication → Users → **Add user** (email + password, auto-confirm).
2. Copy the new user's id and run:

   ```sql
   insert into public.admins (user_id) values ('<uuid>') on conflict do nothing;
   ```

Sign-ups are disabled on the project, so only accounts you create can exist.

## 8. Deploy

Static build, no server: `npm run build` → publish `dist/`. On Vercel, set `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY` for Production + Preview. Supabase Auth must list the deployed domain
(Site URL + redirect allow-list).

`vercel.json` pins the build (`npm run build` → `dist`, which includes the prerender step). Each
route is a real file, so no catch-all rewrite is needed; only `/studio/*` is rewritten to
`index.html` so the dashboard still loads on the static deployment, and unknown paths get
`dist/404.html` (noindex).

`/admin` itself is **not** a valid route: it renders the site's 404 page. The real
path is only ever in the build (and in your password manager), so nobody can find
it by guessing. Changing it is one line — set `VITE_ADMIN_PATH=/your/own/path`
locally and in Vercel, then redeploy.

The live project is `firstformweb` (team *imadmohammed7219-3207's projects*), serving
**firstform.pro.et**, **ethioweb.pro.et** and `firstformweb.vercel.app`. It was last deployed from
this repo with:

```bash
# from a machine with the Vercel CLI, after pushing
vercel deploy --prod
```

The project's *Git connection* in the Vercel dashboard still lists the old `firstform` repository, so
pushes to this repo do not trigger automatic builds. To automate it:
**Project → Settings → Git → Connect Git Repository → `MahirMohammedomer/first-form`** (production
branch `main`). Until then, deploy with the CLI or `vercel deploy --prod` after each push.
