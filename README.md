# Bilton Taheri

Personal founder page for Bilton Taheri, plus an email-gated library of AI scripts, prompts, and workflows. Visitors enter their email; the app stores the signup and sends delivery links via [Resend](https://resend.com).

Homepage copy (hook, startups, story, links) lives in `src/lib/profile.ts`. Library items stay in `src/lib/site-data.ts`.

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
| `RESEND_API_KEY` | From Resend dashboard. Without it, emails are logged to the server console (dev mode) and contacts are not synced. |
| `RESEND_AUDIENCE_ID` | Optional Resend audience id. When this and `RESEND_API_KEY` are both set, each signup is also added as a Resend contact. The on-disk list is still written. This SDK (Resend 4.8) needs an audience id to create a contact, so the sync is skipped when the id is empty. |
| `EMAIL_FROM` | Verified sender, e.g. `MrBilton <hello@mrbilton.com>` |
| `LIBRARY_URL` | Link emailed for main library signup |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain for SEO, sitemap, and `llms.txt` (e.g. `https://mrbilton.com`) |

Subscribers are appended to `data/subscribers.json` (gitignored). That file is local to the server and is lost on redeploy on most hosts. Set `RESEND_AUDIENCE_ID` if you want the same signups kept in Resend Contacts.

Portrait: add an image under `public/` and set `photo.src` in `src/lib/profile.ts`. Leave it empty to show the photo slot.

## SEO & AI discoverability

- **`/sitemap.xml`** and **`/robots.txt`** (allows Google, Bing, GPTBot, Claude, Perplexity, etc.)
- **`/llms.txt`** and **`/llms-full.txt`** for LLM / GEO crawlers
- JSON-LD: `WebSite`, `Person`, `FAQPage`, `ItemList`, resource pages
- Open Graph image, Twitter cards, canonical URLs, FAQ section on the homepage

Set `NEXT_PUBLIC_SITE_URL` in production so canonical links match your live domain.

## How it works

1. **You maintain one list.** Add every script or prompt in `src/lib/site-data.ts` → `libraryItems[]` (title, type, description, optional `body` text).
2. **Visitor enters email** on the homepage, `/library`, or a resource page.
3. **Backend saves the email** to `data/subscribers.json`. If `RESEND_API_KEY` and `RESEND_AUDIENCE_ID` are set, it also adds a Resend contact. A contact error does not block the email.
4. **Email is sent.** Resend sends the library link (`LIBRARY_URL`, default `/library`) or a resource download link.
5. **Library unlocks in the browser.** After a valid signup, `/library` shows the full copy-paste list on that device (localStorage).

## Routes

- `/`: founder page, with the library signup further down the page
- `/library`: gated list of all prompts and scripts (email required)
- `/resources/[slug]`: per-resource download via email
- `POST /api/subscribe`: library signup
- `POST /api/resource`: resource delivery email

Update scripts, prices, and delivery URLs in `src/lib/site-data.ts`.
