import { profile, startups } from "@/lib/profile";

/** Public site URL. Set NEXT_PUBLIC_SITE_URL in production. */
export function getSiteUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://mrbilton.com";
  return url;
}

export const siteName = profile.siteName;

export const defaultTitle = `${profile.fullName} | Founder`;

export const defaultDescription = `${profile.fullName}, founder in ${profile.location}, builds AI-native and agentic products. Startups, work in public, and a free library of AI scripts and prompts.`;

export const keywords = [
  "Bilton Taheri",
  "Bilton",
  "AI-native products",
  "agentic products",
  "AI agents",
  "Realto",
  "Rackz",
  "Prokura",
  "AI automation",
  "AI prompts",
  "n8n workflows",
  "Claude prompts",
  "AI scripts",
  "MrBilton",
  "founder in Germany",
];

const startupNames = startups
  .filter((startup) => !startup.summary.toLowerCase().startsWith("todo"))
  .map((startup) => startup.name)
  .join(", ");

export const faqHeading = "Questions";

export const faqIntro =
  "Short answers about Bilton Taheri and the free script library.";

export const faqs = [
  {
    question: "Who is Bilton Taheri?",
    answer: `${profile.fullName} is a founder based in ${profile.location}. He builds AI-native and agentic products. The startups listed here are ${startupNames}. Way is an earlier project.`,
  },
  {
    question: "What is this website?",
    answer:
      "This is Bilton's personal page. It covers his startups, a short story, and where he builds in public. It also holds a free library of AI prompts, scripts, and workflows.",
  },
  {
    question: "How do I get the scripts and prompts?",
    answer:
      "Enter your email on the homepage or on the library page. A link to the library arrives in your inbox. New prompts are sent when they are added. Some downloads have their own page and their own email.",
  },
  {
    question: "Is the script library free?",
    answer:
      "The main library is free. There is no course and no sales call. Some extra products, including prompt packs, Notion templates, and boilerplates, are paid.",
  },
  {
    question: "What does the library cover?",
    answer:
      "Topics include n8n inbox automation, Claude prompts, WhatsApp AI agents, Stripe recovery scripts, hook writing, PDF-to-agent workflows, Notion setups, and Next.js and Stripe starters.",
  },
] as const;

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}
