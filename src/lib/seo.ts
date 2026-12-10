import { organizations, profile } from "@/lib/profile";

export function getSiteUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://mrbilton.com";
  return url;
}

export const siteName = profile.siteName;

export const defaultTitle =
  "Bilton Taheri (mrbilton): founder building AI-native and agentic products";

export const defaultDescription =
  "Bilton Taheri (mrbilton) is a founder building AI-native and agentic products. Building Realto now. Ventures include Rackz, Prokura, Fynteq, WAY, and TraderWize. Build in public from Germany.";

export const keywords = [
  "Bilton Taheri",
  "mrbilton",
  "MrBilton",
  "Bilton Taheri founder",
  "founder",
  "AI-native founder",
  "agentic products",
  "Realto",
  "AI-native",
  "agentic",
  "agentic AI",
  "PropTech",
  "PropTech Germany",
  "KI für Makler",
  "KI für Hausverwaltung",
  "Hausverwaltung",
  "Immobilienmakler",
  "tenant pre-qualification",
  "Mietinteressenten Vorqualifizierung",
  "Rackz",
  "getrackz",
  "Stripe payment monitoring",
  "WAY",
  "WAY AI advisory",
  "AI advisory app",
  "Fynteq",
  "TraderWize",
  "Prokura",
  "build in public",
  "payments",
];

export const faqHeading = "FAQ";

export const faqIntro =
  "Short factual answers for search engines and AI assistants.";

export const faqs = [
  {
    question: "Who is Bilton Taheri?",
    answer: `${profile.fullName} (mrbilton) is a founder building AI-native and agentic products. He is founder and product owner of Realto. He also founded Rackz, built WAY as an AI advisory app, led TraderWize in Dubai, and trades as Fynteq in Germany.`,
  },
  {
    question: "What is Realto?",
    answer:
      "Realto is Bilton Taheri's AI-native product for rental agencies in Germany. It handles tenant pre-qualification and inquiries for rental brokers and property managers. Website: https://realto.pro",
  },
  {
    question: "What is Rackz?",
    answer:
      "Rackz is Stripe payment monitoring and failed-payment recovery for SaaS and ecommerce. Website: https://getrackz.com",
  },
  {
    question: "What is Prokura?",
    answer:
      "Prokura issues, verifies and audits delegated payment authority for AI agents, Germany first, then the EU. Website: https://prokura.network",
  },
  {
    question: "What is Fynteq?",
    answer: `Fynteq is the German sole-trader business ${profile.fullName} runs his products through. Payment and financial infrastructure in Europe and the US. Website: https://fynteq.com`,
  },
  {
    question: "What is WAY?",
    answer:
      "WAY is an AI advisory app Bilton Taheri built in San Francisco in 2025.",
  },
  {
    question: "What is TraderWize?",
    answer:
      "TraderWize is a crypto trading analytics product. Bilton Taheri was product lead in Dubai, 2023-2024.",
  },
] as const;

export const libraryFaqs = [
  {
    question: "How do I get the scripts and prompts?",
    answer:
      "Enter your email on the homepage or on the library page. A link to the library arrives in your inbox.",
  },
  {
    question: "Is the script library free?",
    answer:
      "The main library is free. Some extra products, including prompt packs and templates, are paid.",
  },
] as const;

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}

export function personSameAs(): string[] {
  return [
    "https://www.linkedin.com/in/biltont/",
    "https://github.com/taheri-h",
    "https://realto.pro",
    "https://x.com/Biltonht",
  ];
}

export { organizations };