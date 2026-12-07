import { profile, startups } from "@/lib/profile";
import { resources } from "@/lib/site-data";
import { absoluteUrl, faqs, siteName } from "@/lib/seo";

function startupLine(startup: (typeof startups)[number]): string {
  const link = startup.href ? ` (${startup.href})` : "";
  const detail = startup.detail ? ` ${startup.detail}` : "";
  const status = startup.status ? ` Status: ${startup.status}.` : "";
  return `- ${startup.name}${link}: ${startup.summary}${detail}${status}`;
}

export function buildLlmsTxt(extended: boolean): string {
  const lines: string[] = [
    `# ${siteName}`,
    "",
    `> ${profile.hook}`,
    "",
    `${profile.fullName} (${profile.legalName}) is a founder based in ${profile.location}. He builds AI-native and agentic products. This site is his personal page, plus a free library of AI prompts, scripts, and workflows.`,
    "",
    `Contact: ${profile.email}`,
    "",
    "## Startups",
    "",
    ...startups.map(startupLine),
    "",
  ];

  if (extended) {
    lines.push("## About", "");
    lines.push(...profile.story.lines, "");
    lines.push(`## ${profile.log.heading}`, "");
    for (const entry of profile.log.entries) {
      lines.push(`- ${entry.mark} ${entry.title} (${entry.meta}): ${entry.text}`);
    }
    lines.push(
      "",
      profile.proof.school,
      profile.proof.cohort,
      `Cities: ${profile.proof.cities}.`,
      `Payments shipped with: ${profile.stack.items.join(", ")}.`,
      "",
    );
    lines.push(
      "",
      `${profile.fullName} is a founder in ${profile.location}. Job title: ${profile.role}. MBA, ${profile.alumniOf}.`,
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
