# Firstform — SEO Playbook
_Last updated: 2026-12-18 · Applies to firstform.pro.et (EN + AM)_

This document is the durable strategy behind the sites' search presence. Each of the
ten strategies says what is **implemented in the codebase**, what is **ongoing
editorial/off-site work** (needs a human), and how to measure it.

Ground rules: bilingual content (en + am) always ships as hreflang pairs; the
canonical domain is **https://firstform.pro.et**; no paid links, no PBNs, no
keyword stuffing — Google guidelines apply to everything below.

---

## 1. Topical map

The site is organised around one entity — **Firstform, a web & software studio in
Addis Ababa** — and three topic territories. Every page exists to earn one of
these territories; nothing else gets published.

| Territory | Hub (pillar) | Spokes (supporting pages) |
|---|---|---|
| **T1 · Web design & business websites in Ethiopia** | `/services/business-websites` | `/pricing` · `/work` · `/faq` · `/` (home) |
| **T2 · Custom software & business systems** | `/services/custom-software` | `/services/cms` · `/services/school-management-system` · `/work/rolldesk` |
| **T3 · E-commerce, booking & mobile apps** | `/services/ecommerce-websites` | `/services/booking-systems` · `/services/mobile-apps` |

Adjacency map (which pages should reference which):

- `/` links everything; nav + footer carry all hubs.
- `/services` is the **pillar hub**: ItemList structured data of all 7 spokes (live),
  plus a card per service.
- Each service page links 3 *related* services (`RelatedServices` component) and its
  own FAQ module — spokes cross-link, hub↔spoke both directions.
- `/work` + `/work/rolldesk` prove T2/T3 with case evidence; they link back to the
  relevant service pages.
- `/pricing` supports all territories (commercial investigation intent).
- `/faq` is the question-cluster answering the long tail for all three territories.

**Topical coverage to add (publishing plan, §10):** a "guides" cluster targeting
informational intent, e.g. *How much does a website cost in Ethiopia (2026)* ·
*Amharic vs English website: what Ethiopian customers expect* · *How to get your
business found on Google in Addis Ababa* · *School management system checklist* ·
*Telebirr & CBE Birr payment integration on a website*. Each guide links **up** to
its hub and **sideways** to 2 sibling guides; hubs gain a "From the guides" block.

**Done:** hub/spoke routes, related-service cross-linking, breadcrumb trails, hub
ItemList schema. **Ongoing:** the guides cluster (see §10 cadence).

## 2. Tiered link building

| Tier | What | Examples / targets | Owner |
|---|---|---|---|
| **Tier 0 — Entity foundations** | Profiles that name the entity consistently (NAP: Firstform, Addis Ababa, +251 95 385 0002, hello@firstform.pro.et). These are citations, not just links. | Google Business Profile (claim + categories: Web designer, Software company), Bing Places, Apple Business Connect, Telegram channel, WhatsApp Business catalog, Facebook/Instagram pages, Ethiopian business directories | **User** (1 afternoon) |
| **Tier 1 — Editorial links to money pages** | Real coverage and listings pointing at hubs/spokes | Client footer credit "Built by Firstform → firstform.pro.et" on every launched site (default-on, ask in contract); Addis Ababa tech community features; TechNext / Sheba / 2Merkato interviews; startup directories (e.g. startupethiopia.com); guest posts on Ethiopian business blogs linking `/services/*` | User + assistant drafts |
| **Tier 2 — Supportive links to Tier 1 assets** | Strengthen the assets that earned links | Shareable artifacts that attract citations: *Website cost in Ethiopia* pricing survey, the Rolldesk case study, a free "Amharic website checklist" PDF hosted at `/guides/…` | User |
| **Tier 3 — Social & community distribution** | Distribution that seeds discovery, not PageRank | Weekly GBP posts, Telegram broadcasts, LinkedIn founder posts, amharic-language threads; events (Addis tech meetups) | User |

Rules: no buying links; client credits use a plain link (no `rel=sponsored` needed
for editorial credit, and **never** `rel=nofollow` deliberately on your own
credit); anchor text stays branded ("Firstform") or natural ("web design in Addis
Ababa"), not exact-match spam; one link per unique domain per quarter is plenty.

**Measure:** GSC "Links" report monthly; new referring domains per quarter (goal:
+3 T1 domains/quarter); GBP insights (calls, direction requests).

## 3. Content clustering

Cluster design = one pillar per territory (see §1) + spokes + guides. Rules every
page must follow:

1. Every page declares its cluster in `<title>`, H1 and first paragraph
   (entity → territory → location, e.g. "…in Ethiopia").
2. Spokes link to their pillar, to ≥2 sibling spokes (the `related` list in
   `src/content/services.ts`), and to the FAQ page.
3. The pillar links every spoke (sitemap of /services + ItemList schema).
4. Breadcrumbs on every inner page (visible trail + BreadcrumbList JSON-LD).
5. Guides (when published) link up to pillar + 2 siblings; pillar gains a "From
   the guides" module — closed loop, no orphans.

**Implemented:** rules 1–4 via components + schema. **Ongoing:** rule 5 with the
guides cluster; internal-link audit quarterly (crawler: `npx linkinator` or Screaming
Frog free tier, check every URL has ≥3 inlinks and zero orphans).

## 4. Visual semantics

Images carry meaning, not just layout:

- **Alt text**: every non-decorative image gets a descriptive, localized alt.
  Done this pass: service artwork (`/art/services/*.webp` → `"<Service> — preview
  artwork"`), feature scenes (→ the feature's own title). Decorative images
  (`aria-hidden` hero mock, background art, live-shot fallbacks) stay `alt=""` by
  design.
- **Social images**: `og:image:alt` + `twitter:image:alt` now ship on every page;
  `og:image`/`twitter:image` point at `/og-image.png` (1200×630, self-hosted).
- **Structured data**: graph includes `ImageObject` (`/#og-image`), referenced as
  `WebPage.primaryImageOfPage`.
- **Captions**: when we add photographed real work, ship `<figure>/<figcaption>`
  with the business name (entity + triple, §9). `Trust.tsx` already uses
  `figure/figcaption` correctly.
- **File hygiene**: images are self-hosted WebP, width/height always set (no CLS),
  `loading="lazy"` except the LCP hero (`fetchpriority=high`).

**Measure:** Lighthouse Accessibility ≥ 95 (alt coverage), GSC "Image search"
impressions, and quarterly alt-text spot checks.

## 5. Passage optimization

Google extracts *passages*, not just pages. Every page is written so that one
passage answers one query fully:

- **Answer-shaped intros**: H1 states the entity + offer + market; the first 1–2
  sentences answer the page's core query directly (e.g. service intros).
- **Self-contained Q&A chunks**: FAQ modules on home, each service page and the
  FAQ page; each question is one `<h3>`-equivalent and its answer stands alone in
  ≤ 60 words — the exact granularity FAQPage rich results need (schema is live on
  all service pages **and** `/faq` as of this pass).
- **Definition lines** for entity disambiguation: "Firstform is an Addis Ababa web
  & software studio…" (About page; also `Organization.slogan` + graph).
- **Snippet-bait formatting**: prices as numbers with ETB, lists with <li>, steps
  as ordered lists — matches "how much", "how to", "what is" queries.
- **Length discipline**: paragraphs ≤ 3–4 sentences; bold lead-ins; no walls of text.

**Measure:** count of queries with impressions where avg. position ≤ 10 but CTR is
low → rewrite that passage; track FAQ rich-result appearance in GSC.

## 6. Entity stacking

Search engines trust entities, not keywords. The Knowledge Graph now sees a
connected stack (all live in the `@graph` of every page):

```
Organization (#org, sameAs telegram/whatsapp, knowsAbout…)
  └── ProfessionalService (#business: NAP, hours, OfferCatalog, areaServed…)
        └── WebSite (#website, publisher → #org)
              └── WebPage (per page: isPartOf #website, about #business)
                    ├── BreadcrumbList (every inner page)
                    ├── ItemList (/services pillar → the 7 Service nodes)
                    ├── Service nodes (provider → #business, about → keywords,
                    │                 isRelatedTo → sibling services)
                    ├── FAQPage (home / service pages / /faq)
                    └── MobileApplication (Rolldesk case study)
ImageObject (/#og-image, referenced as primaryImageOfPage)
```

To keep the stack coherent outside the site: **sameAs everywhere must match** —
the site's `sameAs` (Telegram, WhatsApp) must point to the same profiles listed in
GBP, Bing Places and directories. NAP (Name, Address, Phone) identical across all
of them. When the studio gets a LinkedIn page or a Crunchbase/About.me entry, add
it to `sameAs` in `src/lib/seo.ts`.

**Ongoing (user):** GBP claim + verification; add the studio to Apple Maps; keep
opening hours identical. **Done:** in-graph entity connections above.

## 7. Content pruning

Prune what dilutes, consolidate what competes:

- **404** already noindex; **/studio/*** is disallowed in robots.txt **and** now
  serves `X-Robots-Tag: noindex, nofollow` (vercel.json header).
- **Duplicate/triplicate hazards**: `/index.html` → 301 `/`; `/home`, `/index` →
  `/`; trailing slashes normalised off (`trailingSlash: false`); `.html` stripped
  (`cleanUrls: true`); **host consolidation 301s**: www.firstform.pro.et,
  ethioweb.pro.et and firstformweb.vercel.app → firstform.pro.et (see §8).
- **No thin pages**: every route in the sitemap has ≥ 400 words of unique,
  localized copy and unique title/description (enforced by `scripts/test/seo.test.mjs` —
  297 checks, including uniqueness).
- **CMS discipline**: the family of "small edits" inside the dashboard is fine, but
  the admin doc (`copyPrompt.ts`) already instructs: rewrite, don't delete; merge
  weak sections into stronger ones instead of creating near-duplicate pages.
- **Quarterly audit**: GSC → Pages with zero impressions/clicks for 6 months →
  either rewrite, merge (301 → successor), or remove and 301. Never leave a 200
  with no visitors and no purpose.

**Done:** the rules above are in code. **Ongoing:** the quarterly audit needs GSC
access — a user task (10 minutes once GSC is verified).

## 8. 301 redirects

Implemented in `vercel.json` (permanent=true):

| Source | Destination | Why |
|---|---|---|
| `/index.html`, `/index`, `/home` | `/` | Legacy entry points |
| `/portfolio`, `/portfolio/:path*` | `/work` | Old naming |
| `/case-studies/rolldesk` | `/work/rolldesk` | Old naming |
| `/blog` | `/` | No blog yet; avoid soft-404 leaks |
| `www.firstform.pro.et/*` | `https://firstform.pro.et/*` | Canonical host (host `has` match) |
| `ethioweb.pro.et/*` | `https://firstform.pro.et/*` | Old alias — consolidate signals |
| `firstformweb.vercel.app/*` | `https://firstform.pro.et/*` | Platform alias — consolidate signals |

Plus `cleanUrls` (strips `.html`) and `trailingSlash: false` (drops trailing `/`).

> ⚠️ Note: `firstformweb.vercel.app` now permanently redirects to the canonical
> domain. Branch/preview aliases (`firstformweb-git-….vercel.app`) are unaffected.
> If you want the `.vercel.app` URL to keep serving, remove that one rule.

To add future redirects: edit `vercel.json → redirects`, deploy, then verify with
`curl -sI https://firstform.pro.et/<old-path> | head -1` (expect `301` + `location`).
Case-study and guide slugs retired in future → 301 to the nearest parent, never a
bare 404.

**Done:** all rules above. **Ongoing:** log every retired URL and map it here.

## 9. Semantic triples

Write copy as subject → predicate → object. These triples are already encoded
(visibly + in schema); reuse them everywhere — page copy, alts, captions, GBP
description, directories, social bios:

1. Firstform → builds → fast bilingual websites (Ethiopia)
2. Firstform → serves → Ethiopian businesses and organizations
3. Firstform → located in → Addis Ababa, Ethiopia
4. Firstform → offers → free website prototype before payment
5. Firstform → delivers → a live website in 3 days
6. Firstform → develops → custom software and internal systems
7. Firstform → makes → school management systems (Amharic + English)
8. Firstform → publishes → Rolldesk, a skate-rental management app
9. Firstform → guarantees → your code and domain are yours
10. Firstform → accepts → Bank transfer, Telebirr, CBE Birr
11. Rolldesk → manages → skateboard rental shops
12. Websites by Firstform → rank → amharic + english queries (Google setup included)

Mechanisms: page titles/H1s (triple-shaped), `Organization.knowsAbout`, Service
`about`/`isRelatedTo`, WebPage `about` → business, BreadcrumbList hierarchy — the
graph literally is a triple store. When writing new copy, the subject should be
"Firstform" or the client's business name, never "we" alone in the first sentence
of a page.

## 10. Publishing velocity

Velocity is a *system*, not a sprint. The pipeline is now in place:

- **RSS**: `/rss.xml` is generated on every build/deploy (every page is an entry)
  and linked from the head (`<link rel="alternate" type="application/rss+xml">`).
  When a CMS `guides` collection ships, it will extend this automatically.
- **Sitemap `lastmod`** is emitted per URL on every deploy.
- **Cadence (90-day starter)**:

| Week | Publish | Channel support |
|---|---|---|
| 1 | Guide: *How much does a website cost in Ethiopia? (2026 prices)* | GBP post, Telegram, LinkedIn |
| 2 | Case study: one delivered site, 300 words + 1 image + FAQ (add to /work) | GBP post, client shares |
| 3 | Guide: *Amharic vs English — what Ethiopian buyers expect from a website* | Telegram, LinkedIn |
| 4 | Service refresh: expand `/services/cms` with 3 new FAQs from GSC queries | GBP post |
| 5 | Guide: *Telebirr & CBE Birr on your website — what to ask your developer* | GBP post |
| 6 | Case study: Rolldesk metrics update | LinkedIn |
| 7 | Guide: *Google Business Profile for Ethiopian shops — 15-minute setup* | GBP post ×2 |
| 8 | Guide: *School management systems in Ethiopia — a parent's checklist* | Telegram in school groups |
| 9 | Guide: *Why your Facebook page is not a website* | GBP post, LinkedIn |
| 10 | Pricing page refresh (ETB figures) + FAQ refresh from new queries | — |
| 11 | Guide: *How to move your business online before Meskel (holiday rush)* | GBP post |
| 12 | Quarterly review: prune/merge by GSC data (see §7); set next quarter | — |

- **Repurpose**: each guide ships en + am, one GBP post, one Telegram broadcast,
  one LinkedIn post. One asset → five surfaces → backlinks come from §2 T3.
- **Velocity ≠ spam**: two strong pieces a month beat eight thin ones; thin content
  triggers §7 pruning.

**Ongoing (user + assistant):** drafting each piece (assistant drafts from GSC
query data; user approves), GBP posts, distribution. **Done:** RSS + lastmod +
this calendar.

---

## Implementation status — quick reference

| # | Strategy | In-repo | Needs user |
|---|---|---|---|
| 1 | Topical mapping | ✅ routes, hub, ItemList, cross-links | guides cluster (§10) |
| 2 | Tiered link building | ✅ schema `sameAs`/entity consistency | §2 Tier 0–3, GBP |
| 3 | Content clustering | ✅ related services, breadcrumbs, ItemList | internal-link audit quarterly |
| 4 | Visual semantics | ✅ alts, og/twitter image alt, ImageObject | captions for real-work photos |
| 5 | Passage optimization | ✅ FAQ schema on `/faq` + service pages, answer-shaped copy | GSC-driven passage rewrites |
| 6 | Entity stacking | ✅ connected @graph (Org→Service→FAQ→Article) | GBP/Bing/Apple Places NAP match |
| 7 | Content pruning | ✅ 404 noindex, /studio noindex header, uniqueness tests | quarterly GSC pruning audit |
| 8 | 301 redirects | ✅ vercel.json (host consolidation + legacy paths) | map retired URLs going forward |
| 9 | Semantic triples | ✅ in-graph triples (WebPage→about→business, provider, isRelatedTo) | keep copy triple-shaped |
| 10 | Publishing velocity | ✅ RSS feed, sitemap lastmod, cadence calendar | writing/distribution cadence |

## Measurement checklist (monthly, 20 min)

1. GSC → Performance: impressions, clicks, avg position; export new queries.
2. GSC → Pages: any zero-impression URLs → pruning list (§7).
3. GSC → Links: referring domains (goal +3/quarter).
4. GSC → Enhancements: FAQ rich results valid; no BreadcrumbList errors.
5. `npm run build && npm run test:seo` stays green (297 checks).
6. Lighthouse: SEO/Accessibility ≥ 95 on `/` and one service page.
7. GBP insights: calls, messages, direction requests vs last month.
