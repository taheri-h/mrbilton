# MrBilton — Script library site

Next.js landing page for AI scripts, prompts, and automation workflows. Visitors enter their email; the app stores the signup and sends delivery links via [Resend](https://resend.com).

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**If you see a React / `layout-router` runtime error:** another `node_modules` folder higher on your disk (often `~/node_modules` from an old home-folder `npm install`) can conflict with this app. This project pins React and isolates resolution in `next.config.ts`. Run dev only via `npm run dev` from this folder, then hard-refresh the browser. As a last resort, remove or relocate `~/package-lock.json` and `~/node_modules` if you no longer need that separate install.

## Environment

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | From Resend dashboard. Without it, emails are logged to the server console (dev mode). |
| `EMAIL_FROM` | Verified sender, e.g. `MrBilton <hello@mrbilton.com>` |
| `LIBRARY_URL` | Link emailed for main library signup |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain for SEO, sitemap, and `llms.txt` (e.g. `https://mrbilton.com`) |

Subscribers are appended to `data/subscribers.json` (gitignored).

## SEO & AI discoverability

- **`/sitemap.xml`** and **`/robots.txt`** (allows Google, Bing, GPTBot, Claude, Perplexity, etc.)
- **`/llms.txt`** and **`/llms-full.txt`** for LLM / GEO crawlers
- JSON-LD: `WebSite`, `Person`, `FAQPage`, `ItemList`, resource pages
- Open Graph image, Twitter cards, canonical URLs, FAQ section on the homepage

Set `NEXT_PUBLIC_SITE_URL` in production so canonical links match your live domain.

## How it works

1. **You maintain one list** — add every script/prompt in `src/lib/site-data.ts` → `libraryItems[]` (title, type, description, optional `body` text).
2. **Visitor enters email** — on the homepage, `/library`, or a resource page.
3. **Backend saves the email** — `data/subscribers.json` (your subscriber “database” on disk; export anytime or swap for Supabase/Postgres later).
4. **Email is sent** — Resend sends the library link (`LIBRARY_URL`, default `/library`) or a resource download link.
5. **Library unlocks in the browser** — after a valid signup, `/library` shows the full copy-paste list on that device (localStorage).

## Routes

- `/` — Main library email capture
- `/library` — Gated list of all prompts/scripts (email required)
- `/resources/[slug]` — Per-resource download via email
- `POST /api/subscribe` — Library signup
- `POST /api/resource` — Resource delivery email

Update scripts, prices, and delivery URLs in `src/lib/site-data.ts`.
