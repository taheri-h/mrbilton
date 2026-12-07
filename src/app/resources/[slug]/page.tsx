import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmailCapture } from "@/components/EmailCapture";
import { JsonLd } from "@/components/JsonLd";
import { LibraryGate } from "@/components/LibraryGate";
import { Footer, TopBar } from "@/components/SiteChrome";
import { resourcePageJsonLd } from "@/lib/json-ld";
import { createMetadata } from "@/lib/metadata";
import { profile } from "@/lib/profile";
import { keywords, siteName } from "@/lib/seo";
import { getLibraryItem, getResource } from "@/lib/site-data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { resources } = await import("@/lib/site-data");
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return { title: "Not found" };

  const title = `${resource.name} | ${siteName}`;
  const description = `${resource.description} Scripts and prompts by email from ${profile.fullName}, ${profile.location}.`;

  return createMetadata({
    title,
    description,
    path: `/resources/${slug}`,
    keywords: [
      ...keywords,
      resource.name.toLowerCase(),
      resource.free ? "free AI download" : "AI tools",
      "Claude prompts",
    ],
  });
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  const scriptItem = resource.libraryItemId
    ? getLibraryItem(resource.libraryItemId)
    : undefined;

  const successDesc = resource.free ? (
    <>
      Download link is in your inbox. Give it about 30 seconds.
      <br />
      Free resources also add you to the main script library.
    </>
  ) : (
    <>
      Checkout link is in your inbox.
      <br />
      Questions? Reply to the email or write {profile.email}.
    </>
  );

  return (
    <>
      <JsonLd data={resourcePageJsonLd(slug)} />
      <div className="glow" aria-hidden="true" />
      <TopBar />

      <main id="main-content">
        <article className="wrap page-hero">
          <Link href="/#resources" className="back-link">
            ← All resources
          </Link>
          <div className="kicker">
            {resource.free ? "Free · email to unlock" : "Paid resource"}
          </div>

          {scriptItem ? (
            <LibraryGate
              items={[scriptItem]}
              apiPath="/api/resource"
              resourceSlug={resource.slug}
              title={resource.name}
              compact
              intro={`${resource.description} Enter your email free. The full guide unlocks on this page, and we send you the link for later.`}
            />
          ) : (
            <>
              <h1>{resource.name}</h1>
              <p
                className="sub"
                style={{ textAlign: "left", margin: "0 0 32px" }}
              >
                {resource.description} Enter your email and we&apos;ll send the{" "}
                <strong>script, prompts, or access link</strong> straight to you.
                No account.
              </p>

              <EmailCapture
                apiPath="/api/resource"
                resourceSlug={resource.slug}
                successTitle="CHECK YOUR INBOX."
                successDesc={successDesc}
              />
            </>
          )}

          <div className="micro">
            AI automation · copy-paste ready · {profile.location} ·{" "}
            <Link href="/llms.txt">LLM site map</Link>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
