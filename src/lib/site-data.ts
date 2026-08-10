export type LibraryItemType = "prompt" | "script" | "workflow";

export type LibraryItem = {
  id: string;
  title: string;
  type: LibraryItemType;
  description: string;
  /** Prompt/script text shown after email unlock */
  body?: string;
  fromVideo?: string;
  externalUrl?: string;
};

/** Master list: add every new script/prompt from your videos here. */
export const libraryItems: LibraryItem[] = [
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
};

export const resources: Resource[] = [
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

export const socialLinks = {
  tiktok: "https://tiktok.com",
  youtube: "https://youtube.com",
  x: "https://x.com",
  linkedin: "https://linkedin.com",
};
