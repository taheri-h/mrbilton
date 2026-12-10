import { profile, startups } from "@/lib/profile";
import { resources } from "@/lib/site-data";
import {
  absoluteUrl,
  defaultDescription,
  defaultTitle,
  faqs,
  getSiteUrl,
  organizations,
  personSameAs,
  siteName,
} from "@/lib/seo";

export function homePageJsonLd() {
  const url = getSiteUrl();
  const personId = `${url}/#person`;
  const realtoId = `${url}/#org-realto`;

  const orgNodes = organizations.map((org) => ({
    "@type": "Organization" as const,
    "@id": `${url}/#org-${org.name.toLowerCase()}`,
    name: org.name,
    url: org.url,
    description: org.description,
    founder: { "@id": personId },
    ...(org.name === "Realto"
      ? {
          areaServed: { "@type": "Country", name: "Germany" },
          knowsAbout: [
            "Tenant pre-qualification",
            "Rental agency software",
            "PropTech",
            "AI agents",
          ],
        }
      : {}),
  }));

  return [
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url,
      name: siteName,
      description: defaultDescription,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${url}/#profilepage`,
      url,
      name: defaultTitle,
      description: defaultDescription,
      inLanguage: "en",
      isPartOf: { "@id": `${url}/#website` },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      url,
      name: defaultTitle,
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": personId },
      description: defaultDescription,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.fullName,
      alternateName: [
        profile.legalName,
        profile.shortName,
        profile.brand,
        profile.handle,
      ],
      url,
      email: profile.email,
      jobTitle: profile.role,
      description: defaultDescription,
      image: absoluteUrl(profile.photo.src),
      sameAs: personSameAs(),
      worksFor: { "@id": realtoId },
      affiliation: organizations.map((org) => ({
        "@id": `${url}/#org-${org.name.toLowerCase()}`,
      })),
      address: {
        "@type": "PostalAddress",
        addressCountry: profile.countryCode,
      },
      homeLocation: {
        "@type": "Place",
        name: profile.location,
        address: {
          "@type": "PostalAddress",
          addressCountry: profile.countryCode,
        },
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: profile.alumniOf,
      },
      knowsAbout: [
        "Realto",
        "AI-native products",
        "Agentic products",
        "Tenant pre-qualification",
        "PropTech",
        "KI für Makler",
        "KI für Hausverwaltung",
        "Rackz",
        "WAY",
        "WAY AI advisory",
        "TraderWize",
        "Prokura",
        "Fynteq",
        "Build in public",
        "Payments",
      ],
    },
    ...orgNodes,
    {
      "@type": "ItemList",
      "@id": `${url}/#startups`,
      name: "Ventures",
      itemListElement: startups.map((startup, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: startup.name,
        ...(startup.href ? { url: startup.href } : {}),
        description: startup.summary,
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