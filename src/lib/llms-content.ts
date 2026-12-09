import { organizations, profile, startups } from "@/lib/profile";
import { resources } from "@/lib/site-data";
import {
  absoluteUrl,
  defaultDescription,
  faqs,
  libraryFaqs,
  personSameAs,
  siteName,
} from "@/lib/seo";

function ventureLine(startup: (typeof startups)[number]): string {
  const link = startup.href ? ` ${startup.href}` : "";
  return `- ${startup.name}:${link} ${startup.summary}`;
}

export function buildLlmsTxt(extended: boolean): string {
  const lines: string[] = [
    `# ${siteName}`,
    "",
    `> ${defaultDescription}`,
    "",
    `${profile.fullName} (${profile.legalName}) is the founder of Realto. ${profile.productOwnerRole} at Realto (${profile.realto.href}). ${profile.realto.lead}`,
    "",
    `Co-founded with Daniel Pietschmann. ${profile.hook}`,
    "",
    "## Realto (primary)",
    "",
    `- ${profile.realto.name}: ${profile.realto.href}`,
    `- ${profile.realto.tagline}`,
    `- ${profile.realto.lead}`,
    "",
    "## Other ventures",
    "",
    ...startups
      .filter((s) => s.name !== "Realto")
      .map(ventureLine),
    "",
    "## Organizations",
    "",
    ...organizations.map(
      (org) => `- ${org.name}: ${org.url} ${org.description}`,
    ),
    "",
    "Contact: " + profile.email,
    "",
    "sameAs:",
    ...personSameAs().map((u) => `- ${u}`),
    "",
  ];

  if (extended) {
    lines.push("## Founder journey", "", profile.journey.intro, "");
    for (const entry of profile.journey.entries) {
      lines.push(`- ${entry.when} ${entry.title}: ${entry.text}`);
    }
    lines.push("", "## Why Realto", "", ...profile.story.lines, "");
    lines.push("## FAQ", "");
    for (const item of faqs) {
      lines.push(`### ${item.question}`, "", item.answer, "");
    }
    lines.push("## Library FAQ", "");
    for (const item of libraryFaqs) {
      lines.push(`### ${item.question}`, "", item.answer, "");
    }
  }

  lines.push("## Pages", "");
  lines.push(
    `- Home: ${absoluteUrl("/")}`,
    `- Script library: ${absoluteUrl("/library")}`,
    `- llms.txt: ${absoluteUrl("/llms.txt")}`,
    "",
  );

  lines.push("## Resources", "");
  for (const resource of resources) {
    lines.push(
      `- ${resource.name}: ${absoluteUrl(`/resources/${resource.slug}`)} (${resource.price})`,
    );
  }
  lines.push("");

  if (!extended) {
    lines.push(`Extended summary: ${absoluteUrl("/llms-full.txt")}`, "");
  }

  lines.push(`Sitemap: ${absoluteUrl("/sitemap.xml")}`, "");

  return lines.join("\n");
}