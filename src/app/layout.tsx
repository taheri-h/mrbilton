import type { Metadata } from "next";
import {
  defaultDescription,
  defaultTitle,
  keywords,
} from "@/lib/seo";
import { createMetadata, rootMetadata } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = {
  ...rootMetadata(),
  ...createMetadata({
    title: defaultTitle,
    description: defaultDescription,
    keywords: [...keywords],
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="author" href="/llms.txt" />
      </head>
      <body>{children}</body>
    </html>
  );
}
