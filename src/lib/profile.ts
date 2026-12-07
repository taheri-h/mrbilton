/**
 * Founder page copy. Edit this file to change the homepage text.
 * Do not put copy in components.
 *
 * Anything that starts with "TODO:" is a placeholder. Bilton has not
 * confirmed a public story, startup status, or any revenue, user, or
 * customer number. Leave those lines until he replaces them.
 *
 * Photo: drop a file in /public (for example public/bilton.jpg) and set
 * photo.src to "/bilton.jpg". An empty string keeps the empty photo slot.
 */

export const profile = {
  shortName: "Bilton",
  fullName: "Bilton Taheri",
  siteName: "Bilton Taheri",
  brand: "MrBilton",
  role: "Founder",
  hook: "From interaction to transaction, I build AI-native and agentic products.",
  location: "Germany",
  locationLine: "Based in Germany.",
  email: "hello@mrbilton.com",
  photo: {
    src: "",
    alt: "Bilton Taheri",
    emptyLabel: "Photo",
  },
  navNote: "Germany",
  socials: [
    { label: "X", href: "https://x.com/Biltonht" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/biltont/" },
    { label: "GitHub", href: "https://github.com/taheri-h" },
    { label: "Reddit", href: "https://www.reddit.com/user/Weird_Eye2089/" },
  ],
  startups: {
    heading: "Startups",
    note: "Status badges and numbers are placeholders until they are confirmed.",
  },
  story: {
    heading: "My story",
    note: "These lines are placeholders. Replace each one with the real story.",
    lines: [
      "TODO: Bilton's story",
      "TODO: Bilton's story",
      "TODO: Bilton's story",
      "TODO: Bilton's story",
      "TODO: Bilton's story",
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
    lines: ["Based in Germany.", "TODO: anything else to add here"],
  },
} as const;

export type Startup = {
  name: string;
  href: string | null;
  summary: string;
  detail?: string;
  /** Badge. A TODO value means the real status is not confirmed. */
  status: string;
  /** Revenue, users, or customers. A TODO value means no public number yet. Empty hides the line. */
  metric: string;
  /** Shown when href is null. */
  missingLink?: string;
  earlier?: boolean;
};

export const startups: Startup[] = [
  {
    name: "Realto",
    href: "https://realto.pro",
    summary:
      "AI backoffice for rental brokers and property managers in Germany. It handles tenant pre-qualification and inquiry handling.",
    detail: "Co-founded with Daniel Pietschmann.",
    status: "TODO: status",
    metric: "TODO: public number",
  },
  {
    name: "Rackz",
    href: "https://getrackz.com",
    summary: "Stripe payment monitoring and failed-payment recovery for SaaS.",
    status: "TODO: status",
    metric: "TODO: public number",
  },
  {
    name: "Prokura",
    href: "https://prokura.network",
    summary:
      "Issues, verifies and audits delegated payment authority for AI agents. Germany first, then the EU.",
    status: "TODO: status",
    metric: "TODO: public number",
  },
  {
    name: "Way",
    href: null,
    summary: "TODO: what Way did.",
    detail: "An earlier project.",
    status: "Earlier",
    metric: "",
    missingLink: "No public link yet.",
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
