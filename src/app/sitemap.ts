import type { MetadataRoute } from "next";
import { resources } from "@/lib/site-data";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/library"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/llms.txt"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/llms-full.txt"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const resourceRoutes: MetadataRoute.Sitemap = resources.map((r) => ({
    url: absoluteUrl(`/resources/${r.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: r.free ? 0.9 : 0.75,
  }));

  return [...staticRoutes, ...resourceRoutes];
}
