import { organizations, profile, startups } from "@/lib/profile";
import { resources } from "@/lib/site-data";
import {
  absoluteUrl,
  defaultDescription,
  faqs,
  libraryFaqs,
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
    `${profile.fullName} (${profile.legalName}) is a founder in ${profile.location}. ${profile.hook}`,
    "",
    `Fynteq (${profile.fynteq.href}): ${profile.fynteq.body}`,
    "",
    "## Ventures",
    "",
    ...startups.map(ventureLine),
    "",
    "## Organizations",
    "",
    ...organizations.map(
      (org) => `- ${org.name}: ${org.url} ${org.description}`,
    ),
    "",
    "Contact: " + profile.email,
    "",
    "Social:",
    "- LinkedIn: https://www.linkedin.com/in/biltont/",
    "- X: https://x.com/Biltonht",
    "- GitHub: https://github.com/taheri-h",
    "",
  ];

  if (extended) {
    lines.push("## Founder story", "", ...profile.story.lines, "");
    lines.push("## Changelog v1 to v7", "");
    for (const entry of profile.changelog.entries) {
      lines.push(`- ${entry.mark} ${entry.title} (${entry.meta})`);
    }
    lines.push("", "## FAQ", "");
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
    lines.push(
      `Extended summary: ${absoluteUrl("/llms-full.txt")}`,
      "",
    );
  }

  lines.push(`Sitemap: ${absoluteUrl("/sitemap.xml")}`, "");

  return lines.join("\n");
}