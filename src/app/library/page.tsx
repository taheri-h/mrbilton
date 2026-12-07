import type { Metadata } from "next";
import { Footer, TopBar } from "@/components/SiteChrome";
import { LibraryGate } from "@/components/LibraryGate";
import { createMetadata } from "@/lib/metadata";
import { profile } from "@/lib/profile";
import { keywords, siteName } from "@/lib/seo";
import { libraryItems } from "@/lib/site-data";

export const metadata: Metadata = createMetadata({
  title: `Script library | ${siteName}`,
  description: `Free prompts, scripts, and workflows from ${profile.fullName}. Enter your email once to open the full library.`,
  path: "/library",
  keywords: [...keywords, "script library"],
});

export default function LibraryPage() {
  return (
    <>
      <div className="glow" aria-hidden="true" />
      <TopBar note="Updated after every video" />
      <main id="main-content" className="wrap library-page">
        <LibraryGate items={libraryItems} />
      </main>
      <Footer />
    </>
  );
}
