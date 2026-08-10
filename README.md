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

Subscribers are appended to `data/subscribers.json` (gitignored).

## Routes

- `/` — Main library email capture
- `/resources/[slug]` — Per-resource download via email
- `POST /api/subscribe` — Library signup
- `POST /api/resource` — Resource delivery email

Update scripts, prices, and delivery URLs in `src/lib/site-data.ts`.
