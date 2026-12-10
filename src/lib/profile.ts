/**
 * Founder page copy. Edit this file to change the homepage text.
 */

export const profile = {
  shortName: "Bilton",
  fullName: "Bilton Taheri",
  legalName: "Bilton H. Taheri",
  siteName: "Bilton Taheri",
  brand: "MrBilton",
  handle: "mrbilton",
  role: "Founder",
  identityLine: "Founder building AI-native and agentic products.",
  hook: "I build AI-native and agentic products that handle real money and real customers.",
  introLead:
    "Bilton Taheri (mrbilton). Founder building AI-native and agentic products. Building Realto now.",
  proofLine: "10+ years. Fintech, payments, SaaS, PropTech.",
  country: "Germany",
  countryCode: "DE",
  location: "Germany",
  /** Real inbox for contact, JSON-LD, and llms.txt */
  email: "biltontaheri@gmail.com",
  photo: {
    src: "/bilton.jpg",
    alt: "Bilton Taheri, mrbilton",
    width: 800,
    height: 785,
  },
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
    line: "Tenant pre-qualification and inquiries for Makler and Hausverwaltung.",
    status: "Building since May 2026",
    roleLine: "I am the founder and product owner.",
  },
  moreProjects: {
    heading: "More",
    items: [
      {
        name: "Rackz",
        href: "https://getrackz.com",
        status: "Since 2025",
        line: "Stripe payment monitoring and failed-payment recovery for SaaS and shops.",
      },
      {
        name: "Prokura",
        href: "https://prokura.network",
        status: "Building",
        line: "Delegated payment authority for AI agents. Germany first, then the EU.",
      },
      {
        name: "Fynteq",
        href: "https://fynteq.com",
        status: "Sole trader",
        line: "My German sole-trader business. I run my products through it.",
      },
      {
        name: "WAY",
        href: null,
        status: "2025",
        line: "An AI advisory app. Built in San Francisco.",
      },
      {
        name: "TraderWize",
        href: null,
        status: "2023-2024",
        line: "Crypto trading analytics. Product lead in Dubai.",
      },
    ],
  },
  roadmap: {
    heading: "Roadmap",
    intro: "Newest first.",
    entries: [
      {
        when: "Now",
        label: "Realto",
        text: "AI-native backoffice for rental brokers and property managers in Germany. Tenant pre-qualification and inquiries.",
      },
      {
        when: "2025-2026",
        label: "Prokura",
        text: "Delegated payment authority for AI agents. Auditing and verification for agentic payments.",
      },
      {
        when: "2025",
        label: "WAY",
        text: "An AI advisory app. Built in San Francisco.",
      },
      {
        when: "2025",
        label: "Rackz",
        text: "Stripe payment monitoring and failed-payment recovery. getrackz.com.",
      },
      {
        when: "2024-2025",
        label: "Fynteq",
        text: "German sole-trader business behind my products. Payment and financial infrastructure in Europe and the US.",
      },
      {
        when: "2023-2024",
        label: "TraderWize",
        text: "Crypto trading analytics. Product lead in Dubai.",
      },
      {
        when: "2021-2023",
        label: "MBA",
        text: "FOM University of Applied Sciences.",
      },
      {
        when: "2015-2020",
        label: "PROSEZ",
        text: "SaaS, CRM, ERP, and payments for SMEs. Developer, then founder and CEO.",
      },
    ],
  },
  build: {
    heading: "Library",
    body: "I share prompts and scripts from the build on GitHub and X.",
    github: { label: "GitHub", href: "https://github.com/taheri-h" },
    x: { label: "X", href: "https://x.com/Biltonht" },
    libraryLabel: "Open library",
    libraryMicro: "Email unlock. No spam.",
  },
  contact: {
    helloLabel: "hello",
  },
  places: {
    heading: "Places",
    intro: "Where I have lived, worked, or built.",
    points: [
      { id: "socal", label: "Southern California", lon: -117.8, lat: 33.7 },
      { id: "sf", label: "San Francisco", lon: -122.42, lat: 37.77 },
      { id: "nl", label: "Netherlands", lon: 4.9, lat: 52.37 },
      { id: "frankfurt", label: "Frankfurt", lon: 8.68, lat: 50.11 },
      { id: "dubai", label: "Dubai", lon: 55.27, lat: 25.2 },
    ],
  },
  beyond: {
    heading: "Next",
    body: "I am leaning more personal over time: more adventure, writing, video, social, and travel. This site will grow with that.",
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
      "Stripe payment monitoring and failed-payment recovery for SaaS and ecommerce.",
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
      "German sole-trader business. Bilton Taheri runs his products through Fynteq.",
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
    detail: "Tenant pre-qualification and inquiries for rental agencies in Germany.",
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
    summary: "An AI advisory app.",
    detail: "Built in San Francisco, 2025.",
    status: "Earlier",
    metric: "",
    earlier: true,
  },
  {
    name: "TraderWize",
    href: null,
    summary: "Crypto trading analytics product.",
    detail: "Product lead in Dubai, 2023-2024.",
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