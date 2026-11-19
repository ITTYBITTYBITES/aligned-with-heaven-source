# Aligned With Heaven — legacy consolidation demo (Astro 5)

**Status: LOCAL DEMO — not deployed, not production-approved.**
Built 2026-11-18 from public content extracted from:

- **Site A** — `https://alignedwithheaven.net/` (GoDaddy Website Builder 8 / “Airo”, JS-rendered)
- **Site B** — `https://therealityofdeath.com/` (WordPress 7.1.4 + Elementor, public HTML only)

Goal: one static Astro site, typed content collections with a publication gate, SEO/GEO markup generated from content, and Cloudflare Pages deploy config (`_headers`, `_redirects`) — packaged so you can run and verify it locally before any DNS/hosting decision.

---

## Quick Start (Double-Click)

No terminal required. After unzipping:

- **Windows:** double-click **`run-demo.bat`** — fully self-contained: it detects if Node.js is missing and offers to install it automatically via `winget` (or opens <https://nodejs.org/> with plain instructions if you decline / don’t have winget), installs dependencies on first run, starts the site, and opens the browser.
- **macOS / Linux:** double-click **`run-demo.command`** (first time: if macOS blocks it, right-click → **Open**, or run `chmod +x run-demo.command` once).

Both scripts run `npm install` automatically **only if `node_modules` is missing**, start the site at **http://localhost:4321**, and open your default browser. Keep the black terminal window open while browsing; press `Ctrl+C` to stop. Windows: if Node.js is missing you get the choice to install it with `winget` (no manual clicking through installers), or the script opens nodejs.org for you.

---

## Run it locally (Windows/macOS/Linux)

Requirements: **Node.js ≥ 18.17** (20 LTS recommended) and npm.

```bash
cd aligned-with-heaven-astro-demo
npm install
npm run dev        # http://localhost:4321
```

Full verification (types + build + internal-link audit):

```bash
npm test
```

What `npm test` does: `astro check` (TypeScript + Astro diagnostics) → `astro build` (static site into `dist/`) → `node scripts/verify-build.mjs` (every internal href/src resolves; sitemap/llms.txt/feeds/_headers/_redirects present).

Preview the production build:

```bash
npm run preview    # serves dist/ (use any static server; nothing needs a backend)
```

---

## What is in this build

| Area | Route(s) | Notes |
|---|---|---|
| Home | `/` | Mission, vision, featured books/products, latest post |
| Books hub + detail | `/books/`, `/books/[slug]/` | `Book` JSON-LD, BreadcrumbList, FAQPage where FAQs exist |
| Reality mini-site | `/books/the-reality-of-death-are-you-ready/`, `…/audience/`, `…/free-resource/` | Migrated from Site B (funnel copy, 7 audience questions, Ecclesiastes excerpt, Amazon ebook link — **the only verified purchase URL in either site**) |
| Store | `/store/`, `/store/[slug]/` | OLS products migrated; **no checkout wired** |
| Blog | `/blog/`, `/blog/[slug]/` | The single 2026-11-08 post, migrated from GoDaddy Draft.js JSON |
| About / Speaking / Contact / Give | `/about/`, `/speaking/`, `/contact/`, `/give/` | Copy migrated from Site B author/speaking pages and Site A home |
| Legal | `/privacy-policy/`, `/terms-and-conditions/` | **Placeholders — legacy text was JS-rendered and unextractable; replaced with honest plain-language summaries pending owner/counsel review** |
| Press & News | `/press/`, `/press/reality-of-death-book-launch/` | FOR IMMEDIATE RELEASE (book launch, 2026-11-16); NewsArticle JSON-LD; Amazon links carry the same ASIN, tracking tokens stripped |
| Announcement bar | every page | Rotating top strip: National Hospice + Palliative Care Month badge (links to nphihealth.org per the org’s display requirement) + press release; hospice slide **auto-expires December 1, 2026** (build-time and client-side via `/js/announce.js`) |
| Feeds | `/f.json`, `/f.rss`, `/f.atom` | Same URLs as legacy so subscribers don’t break |
| AI inventory | `/llms.txt` | Generated from collections; see caveats below |
| Sitemap | `/sitemap-index.xml` via `@astrojs/sitemap` | Drafts are never routed, so never appear; `lastmod` from legacy sitemap dates |
| Gate demo | `/books/golfing-with-the-king/` | `status: draft` — **intentionally absent** from routes/sitemap/feeds |

Content lives in `src/content/{books,products,posts}/*.md` and is validated by Zod schemas in `src/content.config.ts`:

```ts
status: 'draft' | 'published' | 'archived'   // publication gate (default draft)
title, description, publishedAt, updatedAt    // required SEO metadata on every web entry
legacyUrl?: string                             // optional, but set on every migrated entry
```

`draft` entries (e.g. Golfing With The King) are excluded from `getStaticPaths`, sitemap, feeds and `llms.txt`. `archived` entries are also excluded — retired URLs should be handled by `public/_redirects` (301 to successor) rather than silently disappearing.

## What is migrated vs. missing (honest inventory)

### Extracted and migrated
- Site A: home/mission/vision/about text, 1 blog post (full text recovered from embedded Draft.js JSON), 3 OLS products (titles, og:descriptions, og:images), shop categories, sitemap dates, feed URLs.
- Site B: home funnel, book page copy + FAQ-shaped sections, audience page (7 thoughts + ideal reader), author bio, speaking topics, contact copy, lead-magnet title, the Amazon ebook link, book/author/ideal-reader images.
- Images: all `img1.wsimg.com` (GoDaddy CDN) and `wp-content/uploads` assets needed by these pages were **downloaded into `public/images/legacy/`** — nothing hotlinks the legacy CDNs.

### NOT migrated / deliberately not invented
- **Legal copy** (privacy/terms) — both legacy pages were client-rendered; replaced with clearly-marked placeholders (see pages).
- **Checkout URLs, PayPal/Stripe/Square links** — none verified; product pages render an explicit “not wired” state instead of a dead or guessed button.
- **Phone number** — Site A footer shows `(772) 772 678 8993`, which is not a valid US number; it is shown for fidelity and flagged here as **UNVERIFIED**. Do not republish until confirmed.
- **ISBNs/ASINs** — none appear in legacy pages; none were invented.
- **Form submissions** — Site A contact and Site B lead-magnet/contact forms are rebuilt as UI only; no provider endpoint is configured.
- **Give/donation destination** — legacy GoDaddy button + PayPal button existed but no live URL was verified; `/give/` explains this and contains no fake link.
- **NTP/Hospice November 2026 badge** (`public/images/legacy/hospice-2026-badge.png`) and the **365 devotional cover proof** (`…/365-devotional-cover-proof.webp`) were rescued but are **not referenced** — both may be time-sensitive/promotional; confirm with the client first.
- **Site A blog comments** — the legacy post hides commenting; nothing to migrate. Site B “hello-world”, uncategorized archive, and author archive are **not** migrated and redirect to `/blog/` and `/about/`.

## Checkout (deliberately not wired)

Products carry `priceCents` only as **legacy reference** and `checkoutUrl: null`. To finish:

1. Books sold via Amazon → keep outbound Amazon links (only the Reality ebook URL is verified today).
2. Ministry-held goods (stickers, books held in stock) → Square POS / Payment Links (see `../aligned-with-heaven-rebuild/SQUARE_AND_EDITOR.md`).
3. Donations → one verified destination (Stripe donation Payment Link or existing PayPal donation URL) on `/give/`.
4. Pass the verified URLs in as `checkoutUrl` in `src/content/products/*.md` — a PR review should confirm them; the build fails on malformed URLs (Zod `.url()`).

## Forms

Wire exactly one hosted provider per form and update `AGENTS.md`-style notes:

- **No new backend needed**: Formspree, Basin, Tally, or the existing **Constant Contact** embed (Site B already used it).
- Keep a privacy notice live before collecting data (fix today’s live dead “Privacy Policy” link on both sites).
- Do not store submissions in this repo and do not add a server.

## Editing content — the Pages CMS admin

The repo root **`.pages.yml`** wires a free Git-backed admin (Pages CMS, https://app.pagescms.org) so a non-technical editor can manage **Books**, **Store products** and **Blog posts** through a friendly web UI. Every save is a normal Git commit; the Zod publication gate (`status: draft|published|archived`) still applies at build time, so an editor can’t ship a broken page. Full client walkthrough: **CMS.md** (sign-in, repo/branch selection, day-to-day editing, what stays off-limits, rollback). Code, layout, redirects and secrets remain agent-owned by design.

## Deployment (when approved — not part of this demo)

**Host:** Cloudflare Pages. Build command `npm run build`, output `dist/`, Node 20.

**Host:** Cloudflare Pages for production (see cutover discipline) — or, for the client-share demo, **GitHub Pages** via the included `.github/workflows/pages.yml`: push this repo to GitHub, then Settings → Pages → Source: “GitHub Actions”. The workflow builds with `SITE_URL=https://ittybittybites.github.io/` (canonicals/sitemap point at the Pages URL) and deploys `dist/` on every push to `main`. Change `SITE_URL` in the workflow (and it falls back to alignedwithheaven.net locally) if the domain changes. Note: GitHub Pages ignores `_headers`/`_redirects` — Cloudflare Pages honors them; migrate host before production traffic.

**Cutover discipline — READ BEFORE TOUCHING DNS:**

1. **Site A email is Microsoft 365.** Copy verbatim before any DNS change:
   `MX alignedwithheaven-net.mail.protection.outlook.com`, `TXT MS=ms88483089`,
   `TXT NETORG63599.onmicrosoft.com`, `TXT v=spf1 include:secureserver.net -all`.
2. **Site B email is GoDaddy professional email.** Export the zone first; SPF is
   `include:_spf-usg2.ppe-hosted.com include:secureserver.net ~all`; legacy
   `NETORGFT21282530.onmicrosoft.com` TXT present. Do not disturb MX while redirecting.
3. **Redirects:**
   - `public/_redirects` ships inside the main project (Site A map + safe Site B paths).
   - **Site B root cannot be handled in the shared project** — Cloudflare Pages `_redirects`
     can’t match hostnames, so `/` would hijack Site A. Use `deploy/_redirects.therealityofdeath.com`
     as a tiny second Pages project attached to `therealityofdeath.com` (recommended),
     or Cloudflare Bulk Redirects on B’s zone with the same mapping.
   - `redirects.json` is the canonical machine-readable table of both.
   - Feeds (`/f.json|rss|atom`) are intentionally **not** redirected — regenerated at the same URLs.
4. Lower DNS TTL 24h ahead; keep the GoDaddy plan one billing cycle as rollback; submit the new
   sitemap in Google Search Console + Bing; monitor 404s/index for 28–90 days.
5. **Archive policy:** archived entries → 301 to a successor in `_redirects`. Nothing is dropped silently.

## SEO / GEO notes

- Every page emits canonical + OG/Twitter via `src/components/SeoHead.astro`; article pages carry `article:published_time`/`modified_time`.
- JSON-LD is generated from collections (`src/lib/jsonld.ts`): `WebSite`, `NGO` (org, 501(c)(3)), `BreadcrumbList`, `Book`, `Product`, `Article`, `FAQPage` (only for FAQs visibly rendered on the page).
- **No `Offer`/price markup** — there is no live price source; the legacy prices may be stale. This is deliberate.
- `llms.txt` is generated because it is cheap; it is an inventory hint, **not** a ranking signal. Google states Search ignores it. Do not promise AI-citation gains from it.
- FAQPage markup accompanies visible FAQ accordions; never add schema for content the user cannot see.

## Security headers & redirects

`public/_headers` sets HSTS, a self-contained CSP (no third parties — tighten/loosen as needed when GA4 or form embeds are added), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and long cache for `/_astro/*`.

## Verification checklist (already run in this build)

- [x] `npm install` clean (Node 20.20.2)
- [x] `npm run check` (see terminal log; zero errors)
- [x] `npm run build` (see terminal log)
- [x] `npm run verify` (internal links + required artifacts)
- [ ] Owner: review placeholder legal pages, unverified phone, prices, and give/checkout URLs
- [ ] Owner: deploy to a `*.pages.dev` preview, spot-check, then schedule cutover

## Repo layout

```
├── run-demo.bat               # Windows double-click launcher (auto-checks/installs Node.js via winget)
├── run-demo.command           # macOS/Linux double-click launcher (chmod +x)
├── .pages.yml                 # Pages CMS (admin) configuration — see CMS.md
├── CMS.md                     # client-facing admin instructions
├── .github/workflows/         # ci.yml (check+build per PR/push) and pages.yml (GitHub Pages deploy)
├── README.md
├── src/content.config.ts      # Zod collections + publication gate
├── src/content/{books,products,posts}/*.md
├── src/layouts/BaseLayout.astro
├── src/components/{SeoHead,BookCard,ProductCard}.astro
├── src/lib/jsonld.ts          # all structured data, one place
├── src/data/site.ts           # identity/nav — the only place the org name lives
├── src/pages/                 # routes (see table above) + f.json/f.rss/f.atom/llms.txt.ts
├── public/                    # robots.txt, _headers, _redirects, images/legacy/
├── deploy/_redirects.therealityofdeath.com   # Site B redirect project/zone map
├── redirects.json             # canonical redirect table (A + B)
└── scripts/verify-build.mjs   # post-build link/artifact audit
```
