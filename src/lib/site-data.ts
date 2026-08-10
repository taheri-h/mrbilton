export const feedItems = [
  "The n8n workflow that runs my whole inbox",
  "Claude prompt that writes 30 days of content",
  "WhatsApp AI agent — full setup, no code",
  "The prompt I use to find business ideas",
  "Automating Stripe recovery with one script",
  "How I generate 20 hooks in 60 seconds",
  "Turning any PDF into a working AI agent",
];

export const stats = {
  prompts: 40,
  workflows: 12,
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
