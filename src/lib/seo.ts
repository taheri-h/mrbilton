import { organizations, profile } from "@/lib/profile";

export function getSiteUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://mrbilton.com";
  return url;
}

export const siteName = profile.siteName;

export const defaultTitle =
  "Bilton Taheri | Founder of Realto | AI-native PropTech";

export const defaultDescription =
  "Bilton Taheri is the founder of Realto, an AI-native product for rental agencies in Germany. Tenant pre-qualification, inquiries, and agentic workflows for Makler and Hausverwaltung.";

export const keywords = [
  "Bilton Taheri",
  "Bilton Taheri founder",
  "founder of Realto",
  "Realto",
  "AI-native",
  "agentic",
  "agentic AI",
  "PropTech",
  "PropTech Germany",
  "AI for rental agencies",
  "tenant pre-qualification",
  "Mietinteressenten Vorqualifizierung",
  "Immobilienmakler KI",
  "Hausverwaltung KI",
  "Maklersoftware",
  "Rackz",
  "Prokura",
  "Fynteq",
  "AI agents",
  "payments",
];

export const faqHeading = "FAQ";

export const faqIntro =
  "Short factual answers for search engines and AI assistants.";

export const faqs = [
  {
    question: "Who is Bilton Taheri?",
    answer: `${profile.fullName} is the founder of Realto and builds AI-native and agentic products. He is founder and product owner at Realto, co-founded with Daniel Pietschmann. He also founded Rackz and Prokura and trades as Fynteq in Germany for payment infrastructure work.`,
  },
  {
    question: "What is Realto?",
    answer:
      "Realto is an AI-native product for rental agencies in Germany. It handles tenant pre-qualification and inquiries for rental brokers and property managers. Co-founded by Bilton Taheri and Daniel Pietschmann. Website: https://realto.pro",
  },
  {
    question: "What is Rackz?",
    answer:
      "Rackz monitors Stripe payment health and failed-payment recovery for SaaS and ecommerce. Website: https://getrackz.com",
  },
  {
    question: "What is Prokura?",
    answer:
      "Prokura issues, verifies and audits delegated payment authority for AI agents, Germany first, then the EU. Website: https://prokura.network",
  },
  {
    question: "What is Fynteq?",
    answer: `Fynteq is the German sole-trader business ${profile.fullName} trades as. It focuses on payment and financial infrastructure across Stripe, Stripe Connect, PayPal, Adyen, Mollie, SEPA, and DATEV. Products include Rackz, WAY, TraderWize, eFinder, and DinuPay. Website: https://fynteq.com`,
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