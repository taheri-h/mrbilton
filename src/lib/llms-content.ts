import { resources } from "@/lib/site-data";
import {
  absoluteUrl,
  defaultDescription,
  faqs,
  siteName,
} from "@/lib/seo";

export function buildLlmsTxt(extended: boolean): string {
  const lines: string[] = [
    `# ${siteName}`,
    "",
    `> ${defaultDescription}`,
    "",
    "MrBilton publishes production-tested AI automation: n8n workflows, Claude/ChatGPT prompts, AI agents, and SaaS tooling. Based in Frankfurt, Germany. Contact: hello@mrbilton.com",
    "",
  ];

  if (extended) {
    lines.push("## About", "");
    lines.push(
      "Bilton (MrBilton) is a solo AI founder building Rackz, Fynteq, and ImmoAgent. The library mirrors every script and prompt from his videos — free via email signup, updated after each upload.",
      "",
    );
    lines.push("## FAQ", "");
    for (const item of faqs) {
      lines.push(`### ${item.question}`, "", item.answer, "");
    }
    lines.push("## Topics in the library", "");
    lines.push(
      "- n8n email and inbox automation",
      "- Claude prompts for content and hooks",
      "- WhatsApp AI agents (no-code setup)",
      "- AI business idea finder script",
      "- Stripe payment recovery automation",
      "- PDF to AI agent pipelines",
      "- Notion workspaces for AI ops",
      "- Next.js + Stripe SaaS boilerplates",
      "",
    );
  }

  lines.push("## Primary pages", "");
  lines.push(`- [Home — free script library](${absoluteUrl("/")})`, "");

  lines.push("## Resources", "");
  for (const r of resources) {
    lines.push(
      `- [${r.name}](${absoluteUrl(`/resources/${r.slug}`)}): ${r.description} (${r.price})`,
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
