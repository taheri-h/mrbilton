import { profile, startups } from "@/lib/profile";
import { resources } from "@/lib/site-data";
import { absoluteUrl, faqs, siteName } from "@/lib/seo";

function startupLine(startup: (typeof startups)[number]): string {
  const link = startup.href ? ` (${startup.href})` : "";
  if (startup.summary.trim().toLowerCase().startsWith("todo")) {
    return `- ${startup.name}${link}: Earlier project. A public description is not ready yet.`;
  }
  const detail =
    startup.detail && !startup.detail.trim().toLowerCase().startsWith("todo")
      ? ` ${startup.detail}`
      : "";
  return `- ${startup.name}${link}: ${startup.summary}${detail}`;
}

export function buildLlmsTxt(extended: boolean): string {
  const lines: string[] = [
    `# ${siteName}`,
    "",
    `> ${profile.hook}`,
    "",
    `${profile.fullName} (${profile.shortName}) is a founder based in ${profile.location}. He builds AI-native and agentic products. This site is his personal page, plus a free library of AI prompts, scripts, and workflows.`,
    "",
    `Contact: ${profile.email}`,
    "",
    "## Startups",
    "",
    ...startups.map(startupLine),
    "",
    "Status labels and any revenue, user, or customer numbers are not published yet.",
    "",
  ];

  if (extended) {
    lines.push("## About", "");
    lines.push(
      `${profile.fullName} is a founder in ${profile.location}. He builds AI-native and agentic products, including Realto (co-founded with Daniel Pietschmann), Rackz, and Prokura. Way is an earlier project and does not have a public description yet. A longer personal story is not published yet.`,
      "",
    );
    lines.push("## Where to find him", "");
    for (const social of profile.socials) {
      lines.push(`- [${social.label}](${social.href})`);
    }
    lines.push("");
    lines.push("## FAQ", "");
    for (const item of faqs) {
      lines.push(`### ${item.question}`, "", item.answer, "");
    }
    lines.push("## Topics in the library", "");
    lines.push(
      "- n8n email and inbox automation",
      "- Claude prompts for content and hooks",
      "- WhatsApp AI agents",
      "- AI business idea finder script",
      "- Stripe payment recovery automation",
      "- PDF to AI agent pipelines",
      "- Notion workspaces for AI ops",
      "- Next.js and Stripe SaaS boilerplates",
      "",
    );
  }

  lines.push("## Primary pages", "");
  lines.push(
    `- [Home](${absoluteUrl("/")}): personal founder page`,
    `- [Script library](${absoluteUrl("/library")}): email-gated prompts, scripts, and workflows`,
    "",
  );

  lines.push("## Resources", "");
  for (const resource of resources) {
    lines.push(
      `- [${resource.name}](${absoluteUrl(`/resources/${resource.slug}`)}): ${resource.description} (${resource.price})`,
    );
  }
  lines.push("");

  if (!extended) {
    lines.push("## Optional", "");
    lines.push(
      `- [Extended site summary for AI systems](${absoluteUrl("/llms-full.txt")})`,
      "",
    );
  }

  lines.push("## Sitemap", "", `- ${absoluteUrl("/sitemap.xml")}`, "");

  return lines.join("\n");
}
