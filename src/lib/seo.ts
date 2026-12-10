import { organizations, profile } from "@/lib/profile";

export function getSiteUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://mrbilton.com";
  return url;
}

export const siteName = profile.siteName;

export const defaultTitle =
  "Bilton (mrbilton): founder building AI-native and agentic products";

export const defaultDescription =
  "Bilton (mrbilton) builds AI-native and agentic products. Realto is an AI-native operating system for rental agencies. Rackz, Prokura, Fynteq, WAY, TraderWize. Build in public from Germany.";

export const keywords = [
  "mrbilton",
  "MrBilton",
  "Bilton founder",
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
    question: "Who is Bilton (mrbilton)?",
    answer: `Bilton (mrbilton) is a founder building AI-native and agentic products. Founder and product owner of Realto. Also founded Rackz, built WAY as an AI advisory app, led TraderWize in Dubai, and runs Fynteq as a fintech agency in Germany.`,
  },
  {
    question: "What is Realto?",
    answer:
      "Realto is an AI-native operating system for rental agencies in Germany. Tenant pre-qualification and inquiries for Makler and Hausverwaltung. Website: https://realto.pro",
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
    answer: `Fynteq is a fintech agency. Payments, automation and AI products for companies in Europe and the US. Website: https://fynteq.com`,
  },
  {
    question: "What is WAY?",
    answer:
      "WAY is an AI advisory app Bilton built in San Francisco in 2025.",
  },
  {
    question: "What is TraderWize?",
    answer:
      "TraderWize is a crypto trading analytics product. Bilton was product lead in Dubai, 2023-2024.",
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