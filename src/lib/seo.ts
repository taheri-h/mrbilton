/** Public site URL — set in production (Vercel: NEXT_PUBLIC_SITE_URL). */
export function getSiteUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://mrbilton.com";
  return url;
}

export const siteName = "MrBilton";

export const defaultTitle =
  "MrBilton — Free AI Prompts, Scripts & Automation Workflows";

export const defaultDescription =
  "Get every prompt, script, and n8n workflow from MrBilton's videos. Free AI automation library for founders — one email, copy-paste ready tools for Claude, agents, and SaaS.";

export const keywords = [
  "AI automation",
  "AI prompts",
  "n8n workflows",
  "Claude prompts",
  "AI agents",
  "no-code automation",
  "AI scripts",
  "ChatGPT prompts",
  "SaaS boilerplate",
  "AI business ideas",
  "WhatsApp AI agent",
  "MrBilton",
  "Frankfurt AI founder",
  "copy paste AI workflows",
  "generative AI tools",
];

export const faqs = [
  {
    question: "What is MrBilton?",
    answer:
      "MrBilton is a free library of AI prompts, automation scripts, and n8n workflows taken from real production systems. Bilton is a solo founder in Frankfurt building AI products (Rackz, Fynteq, ImmoAgent) and sharing what actually works.",
  },
  {
    question: "How do I download the scripts and prompts?",
    answer:
      "Enter your email on mrbilton.com once. You receive a link to the full library in your inbox. New prompts are sent automatically after each video. Individual resources (AI Business Finder, prompt packs, Notion blueprints, SaaS starters) each have their own page with email delivery.",
  },
  {
    question: "Is the MrBilton script library free?",
    answer:
      "Yes. The main video library is free — no course, no sales call. Some extended products (prompt packs, Notion templates, boilerplates) are paid; free tools like the AI Business Finder are included at no cost.",
  },
  {
    question: "What AI and automation topics are covered?",
    answer:
      "Topics include n8n inbox automation, Claude content prompts, WhatsApp AI agents, Stripe recovery scripts, hook generation, PDF-to-agent workflows, Notion AI ops, and Next.js + Stripe SaaS starters.",
  },
  {
    question: "Who creates the content?",
    answer:
      "Bilton (MrBilton) — solo founder in Frankfurt, Germany. Content is from live products and real revenue experiments, not generic guru material.",
  },
  {
    question: "Does MrBilton offer custom AI automation projects?",
    answer:
      "Yes. Bilton takes a limited number of consulting builds: AI agents, business automation, and full systems. Contact hello@mrbilton.com.",
  },
] as const;

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}
