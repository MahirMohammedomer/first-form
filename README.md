# first-form

Firstform marketing site (React + Vite + Tailwind) with a Supabase-backed CMS
and an admin dashboard.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev                  # http://localhost:5173
```

`.env.local` is git-ignored. Three variables:

| Variable | Where it comes from |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project `skfyemnimbghfmtmkxwe` → Settings → API |
| `VITE_SUPABASE_ANON_KEY` | same page, the `anon` / publishable key |
| `VITE_STUDIO_SUBMIT_URL` | optional, defaults to `$VITE_SUPABASE_URL/functions/v1/studio-submit` |

## Pages

| Path | What it is |
| --- | --- |
| `/` | Marketing site |
| `/admin/login` | Email + password sign-in (Supabase Auth) |
| `/admin` | Admin dashboard |

Both admin routes need a session. Anyone can authenticate, but every write is
gated by row-level security through `is_admin()`, which checks the
`public.admins` table — so only rows in that table can actually edit content.

## Admin dashboard

- **Inbox** — `studio-submit` edge function enquiries, with status
  (`new` / `contacted` / `won` / `lost`).
- **Site copy** — all `site_content` rows, grouped by section, searchable,
  switchable between English and Amharic. Plain rows are text inputs; `json`
  rows are validated before saving.
- **Projects** — `projects` rows: title, live URL, category, sort, visibility.
- **Packages** — `packages` rows: names, price, sort, visibility.
- **FAQs** — `faqs` rows: question/answer in both languages, visibility.

Saving a row refreshes the public site without a reload.

## How content is resolved

`CMSProvider` loads every table once. `LanguageProvider` then layers
`site_content` over the bundled `src/i18n.ts` dictionary:

- blank text values and empty JSON arrays are **skipped**, so a half-seeded CMS
  can never blank a live section;
- keys that do not exist in the dictionary are ignored;
- `projects`, `packages` and `faqs` are used by `Showcase`, `Pricing` and `FAQ`
  when they have rows, with the dictionary as fallback.

So the site always renders, and the CMS only overrides what it actually has.

## Backend (Supabase project `skfyemnimbghfmtmkxwe`)

- Tables: `site_content`, `projects`, `packages`, `faqs`, `site_settings`,
  `inquiries`, `reviews`, `feedback`, `admins`, `admin_audit_log`,
  `submission_limits`.
- Edge functions: `studio-submit` (form intake, rate limited, origin allow-list)
  and `cms-seed`.
- Migrations live in `supabase/migrations/`; `supabase/seed.json` is the seed
  payload used by `scripts/generate-seed.cjs`.

### Deployment note

The Vercel project `firstformweb` (domains `firstform.pro.et`,
`ethioweb.pro.et`) is connected to **`MahirMohammedomer/firstform`**, not to
this repository. This repo (`first-form`) holds the newer CMS work and is not
deployed by Vercel yet.
