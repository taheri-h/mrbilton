# Design references (mrbilton personal brand)

Revisited in Chromium at **1440×900** and **390×844** (Dec 2026). Screenshots in `/opt/cursor/artifacts/ref-*`. We steal patterns, not assets or copy.

## marclou.com

- **Takeaways:** Geist, extreme brevity, status as proof, venture rows not cards.
- **Used:** Geist stack; **Now** row with status string; work index below the person, not above.
- **Pushed past:** Full-bleed **MR / BILTON** stack behind the live name (more scale than Marc’s column).

## jakub.kr

- **Takeaways:** Narrow index, one-line rows, ↗ on hover, almost no chrome.
- **Used:** **Work** index + **Now** link row; sibling dim on ledger hover.
- **Pushed past:** Oversized **hello** as footer CTA (jakub’s email vibe, our scale).

## lochie.me

- **Takeaways:** Ledger (when | what | note), hairlines, craft in rules not boxes.
- **Used:** Compact ledger under ventures (MBA, PROSEZ, timeline) with no card UI.
- **Pushed past:** Single merged **Work** block instead of separate roadmap section.

## webdesign.kernjosh.com

- **Takeaways:** Display type is the brand; motion tied to craft.
- **Used:** Hero is **typography-first** (not a product logo).
- **Pushed past:** **Cursor-reactive acid glow** on the name (`HeroSignature`), reduced-motion static accent.

## www.jhey.dev

- **Takeaways:** Huge name, mono labels, live “now” strip, grid atmosphere.
- **Used:** Mono section labels, **Now building Realto** clock, background grid.
- **Pushed past:** Stacked ghost **MR BILTON** + interactive foreground name.

## levels.io

- **Takeaways:** Builder honesty, inline `·` nav, text-first.
- **Used:** `now · work · places · hello · library` nav; no FAQ on the page surface.
- **Pushed past:** Entire page is one confident scroll, fewer than levels’ feed but same tone.

## balajis.com

- **Takeaways:** Thesis voice, minimal accent, credibility without decoration.
- **Used:** Factual FAQ kept in JSON-LD / llms only; dark, serious base.
- **Pushed past:** Acid reserved for **signature moments** (name glow, map pins, handle), not a product band.

## Fonts

**Geist Sans + Geist Mono** via the `geist` package. Inter Tight / Instrument Serif stay dropped.

## Hero concept (this revision)

**One crisp H1: Bilton** at controlled scale (no clipped ghost stack), cursor-lit acid overlay, **mrbilton** handle, identity line, then the live **Now building Realto** strip **below** the name so nothing collides. **Realto** stays in **Now**, not the headline.