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
  productOwnerRole: "Founder and product owner",
  hook: "I build AI-native and agentic products that handle real money and real customers.",
  country: "Germany",
  countryCode: "DE",
  location: "Germany",
  email: "hello@mrbilton.com",
  photo: {
    src: "/bilton.jpg",
    alt: "Bilton Taheri, founder of Realto",
    width: 800,
    height: 785,
  },
  navNote: "Realto",
  socials: [
    { label: "X", href: "https://x.com/Biltonht" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/biltont/" },
    { label: "GitHub", href: "https://github.com/taheri-h" },
    { label: "Reddit", href: "https://www.reddit.com/user/Weird_Eye2089/" },
  ],
  realto: {
    name: "Realto",
    href: "https://realto.pro",
    tagline: "Make every real estate agency AI-native.",
    lead: "An AI-native product for rental agencies in Germany. It handles tenant pre-qualification and inquiries.",
    founderNote:
      "Co-founded with Daniel Pietschmann. I am founder and product owner.",
    status: "Building since May 2026",
    linkLabel: "realto.pro",
  },
  secondary: {
    heading: "Also building",
    intro: "Payment and agent infrastructure alongside Realto.",
    items: [
      {
        name: "Rackz",
        href: "https://getrackz.com",
        line: "Stripe payment monitoring and failed-payment recovery for SaaS and ecommerce. Since 2025.",
      },
      {
        name: "Prokura",
        href: "https://prokura.network",
        line: "Delegated payment authority for AI agents. Germany first, then the EU.",
      },
      {
        name: "Fynteq",
        href: "https://fynteq.com",
        line: "My sole-trader business in Germany. Payment and financial infrastructure across Stripe, Stripe Connect, PayPal, Adyen, Mollie, SEPA, and DATEV. Products include Rackz, WAY, TraderWize, eFinder, and DinuPay.",
      },
    ],
  },
  journey: {
    heading: "Founder journey",
    intro: "A path through payments, SaaS, and PropTech into Realto.",
    entries: [
      {
        when: "2015-2020",
        title: "PROSEZ",
        text: "Built SaaS, CRM, ERP, and payment solutions for SMEs, from developer to co-founder and CEO.",
      },
      {
        when: "2021-2023",
        title: "MBA",
        text: "FOM University of Applied Sciences.",
      },
      {
        when: "2023-2024",
        title: "TraderWize",
        text: "Product lead for crypto trading analytics in Dubai.",
      },
      {
        when: "2024-2025",
        title: "Fynteq",
        text: "Payment and financial infrastructure for startups in Europe and the US.",
      },
      {
        when: "2025",
        title: "WAY and Rackz",
        text: "WAY in San Francisco. Rackz for Stripe payment health and revenue recovery.",
      },
      {
        when: "2025-2026",
        title: "Prokura",
        text: "Delegated payment authority for AI agents.",
      },
      {
        when: "2026",
        title: "Realto",
        text: "AI-native backoffice for rental brokers and property managers in Germany.",
      },
      {
        when: "2026",
        title: "Founders Foundation",
        text: "Startup School Batch #20 and Founders Lab member.",
      },
    ],
  },
  story: {
    heading: "Why Realto",
    lines: [
      "Rental agencies live in inquiries, calls, and paperwork. Most of it repeats.",
      "Realto brings AI agents into that work so teams qualify tenants faster and answer inquiries without losing the thread.",
      "I have spent 10+ years building products across fintech, payments, and SaaS. Realto is where that meets PropTech in Germany.",
    ],
  },
  principles: {
    heading: "How I build",
    items: [
      {
        title: "Real money, real customers",
        body: "I ship for workflows where people and payments cannot break.",
      },
      {
        title: "AI-native, not a bolt-on",
        body: "Agents belong in daily operations, not in a demo sidebar.",
      },
      {
        title: "Ship end to end",
        body: "From the first idea through launch, learning, and scale.",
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
    body: "Based in Germany. Write me or follow the build.",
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
      "AI-native product for rental agencies in Germany. Tenant pre-qualification and inquiry handling for Makler and Hausverwaltung.",
    primary: true,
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
      "German sole-trader business. Payment and financial infrastructure behind Rackz, WAY, TraderWize, eFinder, and DinuPay.",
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
      "Tenant pre-qualification and inquiries for rental agencies in Germany. Co-founded with Daniel Pietschmann.",
    status: "Building, since May 2026",
    metric: "",
  },
  {
    name: "Rackz",
    href: "https://getrackz.com",
    summary:
      "Stripe payment monitoring and failed-payment recovery for SaaS and ecommerce.",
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
    summary: "Payment and financial infrastructure. Sole trader in Germany.",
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