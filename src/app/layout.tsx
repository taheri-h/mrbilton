import type { Metadata } from "next";
import {
  defaultDescription,
  defaultTitle,
  keywords,
} from "@/lib/seo";
import { createMetadata, rootMetadata } from "@/lib/metadata";
import { fontMono, fontSans } from "@/lib/fonts";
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
    <html lang="en" className={`${fontSans.variable} ${fontMono.variable}`}>
      <head>
        <link rel="author" href="/llms.txt" />
      </head>
      <body className={fontSans.className}>{children}</body>
    </html>
  );
}