import { profile, startups } from "@/lib/profile";
import { resources } from "@/lib/site-data";
import {
  absoluteUrl,
  defaultDescription,
  defaultTitle,
  faqs,
  getSiteUrl,
  siteName,
} from "@/lib/seo";

function startupDescription(summary: string, earlier?: boolean): string {
  if (summary.trim().toLowerCase().startsWith("todo")) {
    return earlier ? "Earlier project." : summary;
  }
  return summary;
}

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
      name: defaultTitle,
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": `${url}/#person` },
      description: defaultDescription,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${url}/#person`,
      name: profile.fullName,
      alternateName: [profile.shortName, profile.legalName, profile.brand],
      url,
      email: profile.email,
      jobTitle: profile.role,
      description: profile.hook,
      image: absoluteUrl(profile.photo.src),
      sameAs: profile.socials.map((social) => social.href),
      address: {
        "@type": "PostalAddress",
        addressLocality: profile.city,
        addressCountry: profile.countryCode,
      },
      homeLocation: {
        "@type": "Place",
        name: profile.location,
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.city,
          addressCountry: profile.countryCode,
        },
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: profile.alumniOf,
      },
      knowsAbout: [
        "AI-native products",
        "Agentic products",
        "Artificial intelligence",
        "AI agents",
        "Fintech",
        "Payments",
        "PropTech",
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${url}/#startups`,
      name: "Startups",
      itemListElement: startups.map((startup, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: startup.name,
        ...(startup.href ? { url: startup.href } : {}),
        description: startupDescription(startup.summary, startup.earlier),
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${url}/#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${url}/#resources`,
      name: "Script library resources",
      itemListElement: resources.map((resource, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: resource.name,
        url: absoluteUrl(`/resources/${resource.slug}`),
        description: resource.description,
      })),
    },
  ];
}

export function resourcePageJsonLd(slug: string) {
  const resource = resources.find((item) => item.slug === slug);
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
      name: `${resource.name} | ${siteName}`,
      description: resource.description,
      inLanguage: "en",
      isPartOf: { "@id": `${getSiteUrl()}/#website` },
    },
    app,
  ];
}
