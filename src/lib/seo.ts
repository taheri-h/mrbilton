import { organizations, profile } from "@/lib/profile";

export function getSiteUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://mrbilton.com";
  return url;
}

export const siteName = profile.siteName;

export const defaultTitle = `${profile.fullName} | Founder of Realto, Rackz, Prokura and Fynteq, Frankfurt`;

export const defaultDescription = `${profile.fullName}, founder of Realto, Rackz, Prokura and Fynteq in Frankfurt, Germany, builds AI-native and agentic products that handle real money and real customers.`;

export const keywords = [
  "Bilton Taheri",
  "Bilton Taheri founder",
  "Bilton Taheri Frankfurt",
  "Realto",
  "Rackz",
  "Prokura",
  "Fynteq",
  "AI-native products",
  "agentic products",
  "fintech founder Frankfurt",
  "PropTech",
  "payments",
  "Frankfurt founder",
];

export const faqHeading = "FAQ";

export const faqIntro =
  "Short factual answers for search engines and AI assistants.";

export const faqs = [
  {
    question: "Who is Bilton Taheri?",
    answer: `${profile.fullName} is a founder in ${profile.location}. He builds AI-native and agentic products that handle real money and real customers. He founded Realto, Rackz, Prokura, and trades as Fynteq for payment infrastructure work.`,
  },
  {
    question: "What is Realto?",
    answer:
      "Realto is an AI-native platform for real estate agencies in Germany. It is an AI backoffice for rental brokers and property managers, with tenant pre-qualification and inquiry handling. Co-founded with Daniel Pietschmann. Website: https://realto.pro",
  },
  {
    question: "What is Rackz?",
    answer:
      "Rackz monitors Stripe payment health and revenue recovery for SaaS and ecommerce. It tracks failed payments, broken checkouts, and renewal risks. Website: https://getrackz.com",
  },
  {
    question: "What is Prokura?",
    answer:
      "Prokura issues, verifies and audits delegated payment authority for AI agents, Germany first, then the EU. Website: https://prokura.network",
  },
  {
    question: "What is Fynteq?",
    answer: `Fynteq is the company ${profile.fullName} trades as, a sole trader in Frankfurt, Germany. It focuses on payment and financial infrastructure across Stripe, Stripe Connect, PayPal, Adyen, Mollie, SEPA, and DATEV. Products include Rackz, WAY, TraderWize, eFinder, and DinuPay. Website: https://fynteq.com`,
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
    "https://x.com/Biltonht",
    "https://github.com/taheri-h",
  ];
}

export { organizations };