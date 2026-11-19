# Editing the site content with Pages CMS (the “admin”)

This project ships with a **Git-backed admin UI** (Pages CMS) so a non-technical editor can manage books, store products and blog posts without touching code. It is free, stores nothing outside this repository, and every edit is a normal Git commit you can review or roll back.

> Pages CMS is a content editor, not a dashboard. It does not process orders, manage Square/Stripe inventory, send emails, or control deletions of pages. Those stay with the developer/agent (see “What stays off-limits” below).

## One-time setup (~10 minutes)

You need: the GitHub repo for this project (ask the developer/agent if it isn’t created yet) and a GitHub account for each person who will edit.

1. **Get the code into GitHub** (if not there yet):
   ```bash
   git init -b main
   git add .
   git commit -m "Initial import of Aligned With Heaven demo"
   # create an empty repo on github.com, then:
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. **Connect Pages CMS**: go to **https://app.pagescms.org** → **Sign in with GitHub** → authorize → choose the repository and the branch you edit (`main`, or a `content` branch if you prefer all client edits through Pull Requests).
3. The app reads **`.pages.yml`** from the repo root automatically. You will see three collections in the sidebar: **Books**, **Store products**, **Blog posts**. Nothing else is editable — by design.
4. (Recommended) Turn on **branch protection** for `main`: Settings → Branches → require status checks (`CI` workflow) to pass before merging. Then client edits can only reach the live site green.

## Everyday editing

1. Open https://app.pagescms.org, pick the repo, click a collection, click an entry.
2. Edit fields. The editor mirrors the Markdown front matter:
   - **`draft` / `published` / `archived`** is the publication gate — new drafts are invisible on the site until you switch to `published` (and the site is rebuilt/deployed).
   - **Images**: pick from the media library or upload new ones; uploads land in `public/images/legacy/` and are referenced as `/images/legacy/…`.
   - **Retailers / FAQs / tags** are repeatable field groups; add/remove rows with the buttons on each item.
3. Click **Save**. Pages CMS commits the change to GitHub (you’ll see the commit there). The live site updates on the next deployment — see below.
4. To preview before publishing: keep `status: draft` (or open a PR from a `content` branch — the CI workflow builds the site on every pull request, showing you exactly what would ship).

## What goes live and when

Pages CMS only changes Git. The public site changes when a deployment runs (GitHub Action → GitHub Pages / Cloudflare Pages). After saving, expect a few minutes for the deploy, then hard-refresh (`Ctrl+F5`).

## What stays off-limits (do this through the developer/agent)

- Layout, components, colors, pages, navigation (`src/pages/`, `src/layouts/`, `src/components/`)
- `src/data/site.ts` (org identity, hours, phone), `src/lib/`
- `public/_headers`, `public/_redirects`, `redirects.json`
- `astro.config.mjs`, `package.json`, `.github/`, `src/content.config.ts`
- Deleting a live page — use `archived` + a redirect, or ask
- Anything requiring secrets (payment keys, form provider endpoints)

## If something looks broken

- **Pages CMS shows a validation error** → fix the field it points to (most common: missing title/description/dates, or a non-`https://` link in Retailers).
- **GitHub shows a red ✗ on the last commit** → the build failed; the live site stays on the previous good version. Open the **Actions** tab, click the failed run, read the first error line — or send it to the developer/agent. Never force-push to “make it green”.
- **The site looks stale after saving** → check the latest deployment under Actions (or your Pages dashboard), then hard-refresh.
- **I accidentally deleted/broke an entry** → GitHub → the repo → **History** → find the commit → **Revert** (or `git revert`). Every edit is a normal commit; nothing is lost.

## Ground rules for this specific demo

- Do **not** publish placeholder values: legal pages are placeholders, the phone number is unverified, checkout links are intentionally empty — publishing them is worse than leaving them out.
- **Golfing With The King** is presented as a ministry resource on the homepage, not as a book; confirm its format before adding any product or book listing.
- Keep Amazon links exactly as verified (the only verified one: The Reality of Death ebook `B0HQ14DXF8`; publisher/paperback pages are linked from the press release page, not here).
- The Hospice banner expires **December 1, 2026** automatically; contact the developer to remove it early or extend it.

## Rollback in one minute

GitHub → repo → **Commits** → find the last good one → **Revert** → push → the site redeploys with the old version. If the whole deployment pipeline is broken, revert that too; the previous Pages deployment can be re-activated from the hosting dashboard.
