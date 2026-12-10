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
    `${profile.fullName} (${profile.handle}, ${profile.legalName}) is a founder building AI-native and agentic products. Building ${profile.realto.name} now (${profile.realto.href}). ${profile.realto.line}`,
    "",
    profile.hook,
    "",
    "## Realto (primary)",
    "",
    `- ${profile.realto.name}: ${profile.realto.href}`,
    `- ${profile.realto.tagline}`,
    `- ${profile.realto.line}`,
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
    `Contact: ${profile.contact.helloLabel} (${profile.email})`,
    "",
    "sameAs:",
    ...personSameAs().map((u) => `- ${u}`),
    "",
  ];

  if (extended) {
    lines.push("## Roadmap", "", profile.roadmap.intro, "");
    for (const entry of profile.roadmap.entries) {
      lines.push(`- ${entry.when} ${entry.label}: ${entry.text}`);
    }
    lines.push(
      "",
      "## Intro",
      "",
      profile.introLead,
      profile.proofLine,
      "",
      "## Next",
      "",
      profile.beyond.body,
      "",
    );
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