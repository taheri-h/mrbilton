import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MrBilton — Every prompt from every video",
  description:
    "The full library of scripts, prompts and workflows from every video I post. Free. One email.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
