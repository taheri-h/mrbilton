import type { Metadata } from "next";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";

export function createMetadata({
  title,
  description,
  path = "/",
  keywords,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: "MrBilton",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@mrbilton",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    other: {
      "geo.region": "DE-HE",
      "geo.placename": "Frankfurt",
      "content-language": "en",
    },
  };
}

export function rootMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    applicationName: "MrBilton",
    creator: "Bilton",
    authors: [{ name: "Bilton", url: siteUrl }],
    category: "technology",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}
