/**
 * Founder page copy. Edit this file to change the homepage text.
 */

export const profile = {
  shortName: "Bilton",
  fullName: "Bilton Taheri",
  legalName: "Bilton H. Taheri",
  siteName: "Bilton Taheri",
  brand: "MrBilton",
  role: "Founder",
  hook: "From interaction to transaction, I build AI-native and agentic products.",
  quietLine: "Payments · Open banking · SEPA · AI agents · PropTech",
  city: "Frankfurt",
  country: "Germany",
  countryCode: "DE",
  location: "Frankfurt, Germany",
  email: "hello@mrbilton.com",
  photo: {
    src: "/bilton.jpg",
    alt: "Bilton Taheri",
    width: 800,
    height: 785,
  },
  navNote: "Frankfurt",
  socials: [
    { label: "X", href: "https://x.com/Biltonht" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/biltont/" },
    { label: "GitHub", href: "https://github.com/taheri-h" },
    { label: "Reddit", href: "https://www.reddit.com/user/Weird_Eye2089/" },
  ],
  fynteq: {
    href: "https://fynteq.com",
    body: "I trade as Fynteq, a sole trader in Frankfurt, Germany. Payment and financial infrastructure across Stripe, Stripe Connect, PayPal, Adyen, Mollie, SEPA, and DATEV. Products include Rackz, WAY, TraderWize, eFinder, and DinuPay.",
    linkLabel: "fynteq.com",
  },
  ventures: {
    heading: "Ventures",
    intro: "Current companies first. The log below is v1 to v7.",
    current: [
      {
        name: "Realto",
        href: "https://realto.pro",
        line: "AI-native backoffice for rental brokers and property managers in Germany. Building since May 2026.",
      },
      {
        name: "Rackz",
        href: "https://getrackz.com",
        line: "Stripe payment health and revenue recovery for SaaS and ecommerce. Since 2025.",
      },
      {
        name: "Prokura",
        href: "https://prokura.network",
        line: "Delegated payment authority for AI agents. Germany first, then the EU.",
      },
    ],
  },
  changelog: {
    entries: [
      { mark: "v1", title: "PROSEZ", meta: "2015-2020, Frankfurt" },
      { mark: "v2", title: "TraderWize", meta: "2023-2024, Dubai" },
      { mark: "v3", title: "Fynteq", meta: "Frankfurt" },
      { mark: "v4", title: "WAY", meta: "2025, San Francisco" },
      { mark: "v5", title: "Rackz", meta: "2025" },
      { mark: "v6", title: "Prokura", meta: "Building" },
      { mark: "v7", title: "Realto", meta: "Since May 2026" },
    ],
  },
  story: {
    heading: "Founder story",
    lines: [
      "I build products that handle real money and real customers.",
      "I am a founder and product builder with 10+ years across fintech, payments, SaaS, and PropTech.",
      "Today I am building Realto and Prokura. Fynteq is where my payment ventures live.",
    ],
  },
  principles: {
    heading: "How I build",
    items: [
      {
        title: "Real money, real customers",
        body: "I build for moments when money and people are on the line.",
      },
      {
        title: "Ship the whole way",
        body: "From idea and strategy through build, launch, and scale.",
      },
      {
        title: "AI-native",
        body: "AI agents and agentic workflows in everyday work, not as a side feature.",
      },
    ],
  },
  build: {
    heading: "Build in public",
    body: "Code on GitHub. Notes on X. Free prompts and scripts by email.",
    github: { label: "GitHub", href: "https://github.com/taheri-h" },
    x: { label: "X", href: "https://x.com/Biltonht" },
    libraryLabel: "Open the script library",
    libraryMicro: "No spam. Unsubscribe in one click.",
  },
  contact: {
    heading: "Contact",
    body: "Frankfurt, Germany. Write me or follow the build.",
    emailLabel: "Email",
  },
  alumniOf: "FOM University of Applied Sciences",
  building: {
    github: {
      username: "taheri-h",
      href: "https://github.com/taheri-h",
      heading: "GitHub",
      intro: "Public repositories.",
      empty: "No public repositories to show yet.",
      error: "GitHub did not load. The profile link still works.",
      linkLabel: "Open GitHub",
    },
  },
  library: {
    id: "build",
  },
} as const;

/** Venture facts for SEO, JSON-LD, and llms.txt */
export const organizations = [
  {
    name: "Realto",
    url: "https://realto.pro",
    description:
      "Make every real estate agency AI-native. AI backoffice for rental brokers and property managers in Germany.",
  },
  {
    name: "Rackz",
    url: "https://getrackz.com",
    description:
      "Stripe payment health and revenue recovery for SaaS and ecommerce.",
  },
  {
    name: "Prokura",
    url: "https://prokura.network",
    description:
      "Issues, verifies and audits delegated payment authority for AI agents.",
  },
  {
    name: "Fynteq",
    url: "https://fynteq.com",
    description:
      "Payment and financial infrastructure in Frankfurt, Germany. Sole trader studio behind Rackz, WAY, TraderWize, eFinder, and DinuPay.",
  },
] as const;

export type Startup = {
  name: string;
  href: string | null;
  summary: string;
  detail?: string;
  status: string;
  metric?: string;
  earlier?: boolean;
};

export const startups: Startup[] = [
  {
    name: "Realto",
    href: "https://realto.pro",
    summary: "Make every real estate agency AI-native.",
    detail:
      "AI backoffice for rental brokers and property managers in Germany. Co-founded with Daniel Pietschmann.",
    status: "Building, since May 2026",
    metric: "",
  },
  {
    name: "Rackz",
    href: "https://getrackz.com",
    summary:
      "Stripe payment health and revenue recovery for SaaS and ecommerce.",
    status: "Since 2025",
    metric: "",
  },
  {
    name: "Prokura",
    href: "https://prokura.network",
    summary:
      "Issues, verifies and audits delegated payment authority for AI agents.",
    status: "Building",
    metric: "",
  },
  {
    name: "Fynteq",
    href: "https://fynteq.com",
    summary:
      "Payment and financial infrastructure. Sole trader in Frankfurt, Germany.",
    status: "Current",
    metric: "",
  },
  {
    name: "WAY",
    href: null,
    summary:
      "A financial product that turned financial data into personalized guidance.",
    detail: "2025, San Francisco.",
    status: "Earlier",
    metric: "",
    earlier: true,
  },
  {
    name: "TraderWize",
    href: null,
    summary: "Crypto trading analytics.",
    detail: "2023-2024.",
    status: "Earlier",
    metric: "",
    earlier: true,
  },
  {
    name: "PROSEZ",
    href: null,
    summary: "SaaS, CRM, ERP, and payment solutions for SMEs.",
    detail: "2018-2020.",
    status: "Earlier",
    metric: "",
    earlier: true,
  },
];

export function linkHost(href: string): string {
  try {
    return new URL(href).host.replace(/^www\./, "");
  } catch {
    return href;
  }
}