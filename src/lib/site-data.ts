export type LibraryItemType = "prompt" | "script" | "workflow" | "guide";

export type LibraryItem = {
  id: string;
  title: string;
  type: LibraryItemType;
  description: string;
  /** Prompt/script text shown after email unlock */
  body?: string;
  /** blog = long-form guide; code = monospace script block */
  contentFormat?: "blog" | "code";
  fromVideo?: string;
  externalUrl?: string;
};

/** Master list: add every new script/prompt from your videos here. */
export const libraryItems: LibraryItem[] = [
  {
    id: "claude-secret-codes",
    title: "5 secret codes for Claude",
    type: "prompt",
    description:
      "Five slash commands that change how Claude responds — humanized, deep, or expert mode.",
    fromVideo: "Claude secret codes",
    body: `# 5 secret codes for Claude

1. /ghost — humanized answer that passes AI detectors
2. /UDA — breaks down your situation and finds the real problem
3. OODA — step by step action plan right now
4. L99 — expert level response, no simplification
5. /godmode — most complete and detailed answer possible

How to use: paste any code on its own line before your question in Claude.`,
    contentFormat: "code",
  },
  {
    id: "claude-code-ui-skills",
    title: "3 Claude Code Skills That Fix Your UI",
    type: "guide",
    contentFormat: "blog",
    description:
      "Emil design skill, Impeccable, and Animate — install once, stop shipping generic AI-looking interfaces.",
    fromVideo: "Claude Code UI skills",
    body: `If you've ever built something with Claude Code and felt a little embarrassed by how it looked — you're not alone. The output works, but it doesn't *feel* designed. Everything looks the same: generic fonts, flat buttons, zero personality.

These 3 free skills fix that. Install them once and Claude immediately starts producing interfaces that actually look like a human designer touched them.

## Skill 1 — Emil Kowalski's Design Skill

This one comes straight from Emil Kowalski — one of the most respected design engineers in the industry. He built it based on everything he's written and taught about building great user interfaces.

What it fixes: Claude normally adds animations that feel robotic and stiff. This skill teaches it real motion principles — proper easing curves, timing, transitions that feel natural instead of jarring. Your UI goes from "it works" to "this feels premium."

**GitHub:** [emilkowalski/skill](https://github.com/emilkowalski/skill)

**How to install — run this in your terminal:**

\`\`\`
npx skills add emilkowalski/skill
\`\`\`

**How to use it:** Don't leave it on all the time. When you want to add animations or review your UI, just tell Claude: *"use the Emil skill to review my animations"* — and it will apply Emil's principles to your code.

> 💡 Best for: any time you're adding hover effects, modals, transitions, or page animations.

## Skill 2 — Impeccable

This is the most powerful design skill available for Claude Code right now. Built by Paul Bakaus, a former Google engineer, it has over 10,000 stars on GitHub and is used by thousands of developers who are tired of their apps looking like AI built them.

What it fixes: Impeccable gives Claude a complete design vocabulary. It knows what bad AI-generated design looks like — purple gradients, nested cards, Inter font everywhere, grey buttons with glows — and it actively avoids all of it. It comes with 23 commands you can use to steer Claude with precision.

**GitHub:** [pbakaus/impeccable](https://github.com/pbakaus/impeccable)

**How to install — run this in your terminal:**

\`\`\`
npx skills add pbakaus/impeccable
\`\`\`

**The commands you'll actually use:**

- \`/polish\` — Run this before you ship anything. Claude goes through your entire UI and tightens up every spacing, font size, colour, and alignment. Takes 30 seconds and makes a huge difference.
- \`/audit\` — Scans your UI for design problems and tells you exactly what's wrong.
- \`/critique\` — Gives you an honest UX review: hierarchy, clarity, flow.
- \`/arrange\` — Fixes layout and spacing that feels off.
- \`/typeset\` — Fixes your typography: font choices, sizing, line height.

> 💡 Make \`/polish\` a habit. Run it before every single ship. It's the fastest way to go from "looks like AI" to "looks professional."

## Skill 3 — Animate Skill (based on Emil Kowalski's course)

This one goes deeper on animations specifically. While Skill 1 covers Emil's general design principles, this skill is focused entirely on motion — built around his *Animations on the Web* course. If your app has a lot of moving parts, this is worth adding alongside Skill 1.

What it fixes: It teaches Claude the exact animation patterns that make interfaces feel alive — how to handle modals, toasts, hover states, stagger effects, and scroll animations the right way. It also enforces performance best practices so your animations don't cause lag.

**GitHub:** [delphi-ai/animate-skill](https://github.com/delphi-ai/animate-skill)

**How to install — run this in your terminal:**

\`\`\`
npx skills add https://github.com/delphi-ai/animate-skill
\`\`\`

**What's included:** 8 complete working animation examples, easing and timing reference guides, and performance rules that keep everything running at 60fps.

> 💡 Pro tip: Use this together with Impeccable for best results. Apply this skill when building animations, then run \`/polish\` from Impeccable before you ship.

## The Workflow That Actually Works

Here's the simple process to follow on every project:

1. Install all 3 skills once — you only need to do this once globally
2. Build your UI with Claude Code as you normally would
3. When adding any animations → tell Claude *"use the Emil skill"* or *"use the animate skill"*
4. Before shipping → run \`/polish\` from Impeccable
5. Ship something that doesn't look like AI built it

That's it. These 3 skills together cost you nothing and take about 5 minutes to set up. The difference in output quality is immediate.

## Want to Go Further?

If you want to see how I use AI to run 3 businesses from a laptop — content, leads, payments, and client management all automated — I put the full system into one resource.

👉 [WhatsApp AI Agent Kit — Answer Leads 24/7](/library#whatsapp-agent)

Everything you need to set up your first AI agent. Step by step. Ready to run.

---

*Built by MrBilton · Follow on TikTok for daily AI automation tips*`,
  },
  {
    id: "inbox-n8n",
    title: "The n8n workflow that runs my whole inbox",
    type: "workflow",
    description: "Auto-label, draft replies, and route VIP senders.",
    fromVideo: "Inbox on autopilot",
    body: `// Replace with your full n8n export or step list
1. Gmail trigger → new email
2. Claude node → classify + draft
3. Slack notify if urgent`,
  },
  {
    id: "claude-30d-content",
    title: "Claude prompt that writes 30 days of content",
    type: "prompt",
    description: "One-shot system prompt for a month of posts from your offer.",
    body: `You are my content strategist. My offer: [OFFER].
Audience: [AUDIENCE]. Tone: direct, no fluff.
Output 30 posts: hook + body + CTA. Formats: story, list, myth-bust.`,
  },
  {
    id: "whatsapp-agent",
    title: "WhatsApp AI agent — full setup, no code",
    type: "workflow",
    description: "Connect WhatsApp Business API to an AI reply flow.",
    fromVideo: "WhatsApp agent",
  },
  {
    id: "business-ideas-prompt",
    title: "The prompt I use to find business ideas",
    type: "prompt",
    description: "Scores ideas on speed, margin, and AI leverage.",
    body: `List 10 business ideas for [SKILL] + [MARKET].
Score each 1–10 on: time-to-first-€, defensibility, automation potential.
Return top 3 with first validation step this week.`,
  },
  {
    id: "stripe-recovery",
    title: "Automating Stripe recovery with one script",
    type: "script",
    description: "Webhook handler + email sequence for failed payments.",
  },
  {
    id: "hooks-60s",
    title: "How I generate 20 hooks in 60 seconds",
    type: "prompt",
    description: "Short-form hooks from one bullet list of outcomes.",
    body: `Product: [X]. Outcome bullets: [paste].
Generate 20 hooks under 12 words. Mix curiosity, proof, and contrarian.`,
  },
  {
    id: "pdf-to-agent",
    title: "Turning any PDF into a working AI agent",
    type: "workflow",
    description: "Ingest PDF → chunk → tool-calling agent with citations.",
  },
];

export const feedItems = libraryItems.map((item) => item.title);

export const stats = {
  prompts: libraryItems.filter((i) => i.type === "prompt").length,
  workflows: libraryItems.filter((i) => i.type === "workflow").length,
};

export type Resource = {
  slug: string;
  name: string;
  description: string;
  price: string;
  free: boolean;
  emailSubject: string;
  /** Link or path sent in the delivery email */
  deliveryUrl: string;
  deliveryBlurb: string;
  /** Shows full script on the resource page after email unlock */
  libraryItemId?: string;
};

export const resources: Resource[] = [
  {
    slug: "claude-secret-codes",
    name: "5 SECRET CODES FOR CLAUDE",
    description:
      "Ghost, UDA, OODA, L99, Godmode — five slash commands that unlock different Claude modes.",
    price: "FREE",
    free: true,
    libraryItemId: "claude-secret-codes",
    emailSubject: "Your 5 secret Claude codes — MrBilton",
    deliveryUrl: "https://mrbilton.com/resources/claude-secret-codes",
    deliveryBlurb:
      "Five copy-paste codes: /ghost, /UDA, OODA, L99, /godmode — plus when to use each.",
  },
  {
    slug: "claude-code-ui-skills",
    name: "3 CLAUDE CODE UI SKILLS",
    description:
      "Emil design skill, Impeccable & Animate — fix generic AI UI in 5 minutes. Free install guide.",
    price: "FREE",
    free: true,
    libraryItemId: "claude-code-ui-skills",
    emailSubject: "3 Claude Code skills that fix your UI — MrBilton",
    deliveryUrl: "https://mrbilton.com/resources/claude-code-ui-skills",
    deliveryBlurb:
      "Step-by-step install for Emil, Impeccable, and Animate skills plus the ship workflow.",
  },
  {
    slug: "ai-business-finder",
    name: "AI BUSINESS FINDER",
    description:
      "Answer 7 questions. Get 5 AI businesses you can start this week.",
    price: "FREE",
    free: true,
    emailSubject: "Your AI Business Finder script",
    deliveryUrl: "https://mrbilton.com/downloads/ai-business-finder.zip",
    deliveryBlurb:
      "The questionnaire + scoring script I use to shortlist AI business ideas in under 10 minutes.",
  },
  {
    slug: "prompt-packs",
    name: "PROMPT PACKS",
    description: "The prompt systems I run daily. Copy, paste, done.",
    price: "€9–17",
    free: false,
    emailSubject: "MrBilton — Prompt packs preview + checkout",
    deliveryUrl: "https://mrbilton.com/shop/prompt-packs",
    deliveryBlurb:
      "Starter pack with 12 production prompts. Full library unlocks after purchase — link inside.",
  },
  {
    slug: "notion-ai-blueprints",
    name: "NOTION AI BLUEPRINTS",
    description:
      "Pre-built workspaces for AI workflows, agents and SaaS ops.",
    price: "€9–49",
    free: false,
    emailSubject: "Notion AI blueprints — access link",
    deliveryUrl: "https://mrbilton.com/shop/notion-blueprints",
    deliveryBlurb: "Duplicate-ready Notion templates for agents, ops, and content pipelines.",
  },
  {
    slug: "saas-boilerplates",
    name: "SAAS BOILERPLATES",
    description: "Next.js + Stripe starters. Skip setup, ship the product.",
    price: "€29–199",
    free: false,
    emailSubject: "SaaS boilerplate — repo access",
    deliveryUrl: "https://mrbilton.com/shop/boilerplates",
    deliveryBlurb:
      "Production Next.js starters with auth, Stripe, and email capture wired up.",
  },
];

export function getResource(slug: string): Resource | undefined {
  return resources.find((r) => r.slug === slug);
}

export function getLibraryItem(id: string): LibraryItem | undefined {
  return libraryItems.find((i) => i.id === id);
}

export const socialLinks = {
  tiktok: "https://tiktok.com",
  youtube: "https://youtube.com",
  x: "https://x.com",
  linkedin: "https://linkedin.com",
};
