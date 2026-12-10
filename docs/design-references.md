# Design references (founder homepage)

Studied in Chromium at **1440×900** and **390×844** (Dec 2026). Screenshots in `/opt/cursor/artifacts/ref-*`. We did not copy code, assets, or text.

## marclou.com

- **Takeaways:** Tight Geist sans hierarchy; startup rows with name + status pill + one-line proof; first-person copy with **numbers** not adjectives; generous whitespace in a defined content column.
- **Used on mrbilton:** Geist Sans + Mono stack; Realto as primary venture with a visible **status** string; honest `10+ years` proof line; compact “more projects” list below the focus.

## jakub.kr

- **Takeaways:** Narrow index (~644px); **name + grey descriptor** on one row; hover reveals ↗ and extra detail; almost no chrome.
- **Used:** Index-style links for Rackz / Prokura / Fynteq; row hover arrow and sibling dimming on the roadmap table.

## lochie.me

- **Takeaways:** Ruled **ledger rows** (when | what | note); playful craft without heavy UI; short lowercase voice.
- **Used:** Roadmap as a three-column ledger with hairline rules; hover dims other rows.

## webdesign.kernjosh.com

- **Takeaways:** Display type carries personality; one **memorable headline moment**; motion tied to craft.
- **Used:** Oversized **Realto** display word as the hero moment (our own layout, not scroll-collage).

## www.jhey.dev

- **Takeaways:** Huge name + **mono uppercase micro-labels** (wide letter-spacing); optional live “now” strip.
- **Used:** Geist Mono for section labels and nav; **live “Now building Realto”** line with Berlin time.

## levels.io

- **Takeaways:** Text-first honesty; inline `·` nav; build-in-public feed aesthetic.
- **Used:** Top inline nav (`realto · roadmap · library · llms`); plain builder tone in intro copy.

## balajis.com

- **Takeaways:** Serious, thesis-driven **text-first** publishing; minimal accent on actions only.
- **Used:** Restrained palette (near-black + one acid accent on the hero band only); FAQ answers stay factual and short.

## Fonts we dropped

**Inter Tight** and **Instrument Serif** were replaced after this study. **marclou.com** (closest comp) uses **Geist**, and **jhey.dev** reinforces a **mono accent** for labels and “now” metadata. Geist ships via the `geist` npm package (Vercel license) and `next/font` integration.