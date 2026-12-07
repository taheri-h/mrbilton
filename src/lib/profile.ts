/**
 * Founder page copy. Edit this file to change the homepage text.
 * Do not put copy in components.
 *
 * Photo: add public/bilton.jpg, then set photo.src to "/bilton.jpg".
 * An empty src keeps the initials slot.
 *
 * Do not add revenue, user, or customer numbers until Bilton publishes them.
 * Leave metric as "" and the card hides that line.
 */

export const profile = {
  shortName: "Bilton",
  fullName: "Bilton Taheri",
  legalName: "Bilton H. Taheri",
  siteName: "Bilton Taheri",
  brand: "MrBilton",
  role: "Founder",
  hook: "From interaction to transaction, I build AI-native and agentic products.",
  city: "Frankfurt",
  country: "Germany",
  countryCode: "DE",
  location: "Frankfurt, Germany",
  locationLine: "Based in Frankfurt, Germany.",
  alumniOf: "FOM University of Applied Sciences",
  email: "hello@mrbilton.com",
  photo: {
    src: "",
    alt: "Bilton Taheri",
    initials: "BT",
  },
  navNote: "Frankfurt",
  socials: [
    { label: "X", href: "https://x.com/Biltonht" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/biltont/" },
    { label: "GitHub", href: "https://github.com/taheri-h" },
    { label: "Reddit", href: "https://www.reddit.com/user/Weird_Eye2089/" },
  ],
  startups: {
    heading: "Startups",
    note: "Current companies come first. Earlier ones are marked.",
  },
  story: {
    heading: "My story",
    lines: [
      "I build products that handle real money and real customers.",
      "I'm a founder and product builder, with 10+ years across fintech, payments, SaaS, and PropTech.",
      "Today I'm building Realto, an AI-native platform for real estate agencies. We bring AI agents and agentic workflows into everyday work: lead management, customer communication, and sales.",
      "Before Realto I founded and built Fynteq, Prokura, Rackz, PROSEZ, WAY, and TraderWize, across payment infrastructure, payment automation, open banking, SEPA, financial software, and digital assets.",
      "I like turning complex problems into products people actually use, from the first idea and the product strategy through building, launching, and scaling. An engineering background and an MBA help me hold technology, product thinking, and business execution together.",
    ],
    pathHeading: "Path",
    path: [
      { years: "2011-2012", text: "Software intern at ITA." },
      {
        years: "2015-2018",
        text: "Software developer at PROSEZ in Frankfurt. ERP, CRM, ecommerce, and payment integrations.",
      },
      {
        years: "2018-2020",
        text: "Co-founder and CEO of PROSEZ, a digital services company delivering SaaS, CRM, ERP, and payment solutions for SMEs.",
      },
      {
        years: "2020-2024",
        text: "Product systems designer at Medizinische Medien Informations GmbH in Frankfurt. Healthcare and E-Rezept workflows.",
      },
      {
        years: "2021-2023",
        text: "MBA, FOM University of Applied Sciences.",
      },
      {
        years: "2023-2024",
        text: "Product lead at TraderWize in Dubai. Crypto trading analytics.",
      },
      {
        years: "2024-2025",
        text: "Co-founder of Fynteq in Frankfurt. Payment and financial infrastructure across Stripe, Stripe Connect, PayPal, Adyen, Mollie, SEPA, and DATEV.",
      },
      {
        years: "2025",
        text: "Co-founder and product lead of WAY in San Francisco.",
      },
      { years: "2025", text: "Founder of Rackz." },
      {
        years: "2026",
        text: "Founders Foundation Startup School, Batch #20, and a Founders Lab member.",
      },
      { years: "2026", text: "Co-founder of Realto." },
    ],
  },
  building: {
    heading: "Building in public",
    intro: "Public code is on GitHub. Short updates are on X.",
    github: {
      username: "taheri-h",
      href: "https://github.com/taheri-h",
      heading: "GitHub",
      intro: "Recent public repositories.",
      empty: "No public repositories to show yet.",
      error: "GitHub did not load. The profile link still works.",
      linkLabel: "Open GitHub",
    },
    x: {
      heading: "Posts on X",
      href: "https://x.com/Biltonht",
      body: "Notes from the build live on X. They are not copied onto this page.",
      linkLabel: "Open X",
    },
  },
  library: {
    id: "library",
    kicker: "Free",
    heading: "Script library",
    body: "Prompts, scripts, and workflows from the videos. Leave your email and the library link comes to you. New ones go out when I add them.",
    micro: "No spam. Unsubscribe in one click.",
    openLabel: "Open the full library",
    resourcesTitle: "More downloads",
    resourcesNote: "Each one has its own page",
  },
  personal: {
    heading: "Personal",
    lines: ["Based in Frankfurt, Germany."],
  },
} as const;

export type Startup = {
  name: string;
  href: string | null;
  summary: string;
  detail?: string;
  status: string;
  /** Revenue, users, or customers. Empty hides the line. */
  metric?: string;
  missingLink?: string;
  earlier?: boolean;
};

export const startups: Startup[] = [
  {
    name: "Realto",
    href: "https://realto.pro",
    summary: "Make every real estate agency AI-native.",
    detail:
      "AI backoffice for rental brokers and property managers in Germany. It handles tenant pre-qualification and inquiry handling. Co-founded with Daniel Pietschmann.",
    status: "Building, since May 2026",
    metric: "",
  },
  {
    name: "Rackz",
    href: "https://getrackz.com",
    summary:
      "Stripe payment health and revenue recovery for SaaS and ecommerce. It monitors failed payments, broken checkouts, and renewal risks.",
    status: "Since 2025",
    metric: "",
  },
  {
    name: "Prokura",
    href: "https://prokura.network",
    summary:
      "Issues, verifies and audits delegated payment authority for AI agents. Germany first, then the EU.",
    status: "Building",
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
    name: "Fynteq",
    href: "https://fynteq.com",
    summary:
      "Payment and financial infrastructure for startups in Europe and the US.",
    detail: "2024-2025.",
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

export function isPlaceholder(value: string): boolean {
  return value.trim().toLowerCase().startsWith("todo");
}

export function linkHost(href: string): string {
  try {
    return new URL(href).host.replace(/^www\./, "");
  } catch {
    return href;
  }
}
