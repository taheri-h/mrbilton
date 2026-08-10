import { resources } from "@/lib/site-data";
import {
  absoluteUrl,
  defaultDescription,
  faqs,
  getSiteUrl,
  siteName,
} from "@/lib/seo";

export function homePageJsonLd() {
  const url = getSiteUrl();

  return [
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url,
      name: siteName,
      description: defaultDescription,
      inLanguage: "en",
      publisher: { "@id": `${url}/#person` },
    },
    {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      url,
      name: defaultDescription,
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": `${url}/#person` },
      description: defaultDescription,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${url}/#person`,
      name: "Bilton",
      alternateName: siteName,
      url,
      email: "hello@mrbilton.com",
      jobTitle: "Founder",
      worksFor: {
        "@type": "Organization",
        name: siteName,
        url,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Frankfurt",
        addressCountry: "DE",
      },
      knowsAbout: [
        "Artificial Intelligence",
        "Business automation",
        "n8n",
        "SaaS",
        "AI agents",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${url}/#resources`,
      name: "MrBilton AI resources",
      itemListElement: resources.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.name,
        url: absoluteUrl(`/resources/${r.slug}`),
        description: r.description,
      })),
    },
  ];
}

export function resourcePageJsonLd(slug: string) {
  const resource = resources.find((r) => r.slug === slug);
  if (!resource) return [];

  const url = absoluteUrl(`/resources/${resource.slug}`);

  const app: Record<string, unknown> = {
    "@type": "SoftwareApplication",
    name: resource.name,
    description: resource.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url,
    author: { "@id": `${getSiteUrl()}/#person` },
  };

  if (resource.free) {
    app.offers = {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url,
    };
  }

  return [
    {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      url,
      name: `${resource.name} — ${siteName}`,
      description: resource.description,
      inLanguage: "en",
      isPartOf: { "@id": `${getSiteUrl()}/#website` },
    },
    app,
  ];
}
