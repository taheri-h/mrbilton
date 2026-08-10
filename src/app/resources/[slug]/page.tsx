import Link from "next/link";
import { notFound } from "next/navigation";
import { EmailCapture } from "@/components/EmailCapture";
import { Footer, TopBar } from "@/components/SiteChrome";
import { getResource } from "@/lib/site-data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { resources } = await import("@/lib/site-data");
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return { title: "Not found" };
  return {
    title: `${resource.name} — MrBilton`,
    description: resource.description,
  };
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  const successDesc = resource.free ? (
    <>
      Download link is in your inbox — check in ~30 seconds.
      <br />
      Free resources also add you to the main script library.
    </>
  ) : (
    <>
      Checkout / access link is in your inbox.
      <br />
      Questions? Reply to the email or write hello@mrbilton.com.
    </>
  );

  return (
    <>
      <div className="glow" />
      <TopBar />

      <section className="wrap page-hero">
        <Link href="/#resources" className="back-link">
          ← All resources
        </Link>
        <div className="kicker">{resource.free ? "Free download" : "Paid resource"}</div>
        <h1>{resource.name}</h1>
        <p className="sub" style={{ textAlign: "left", margin: "0 0 32px" }}>
          {resource.description} Enter your email and we&apos;ll send the{" "}
          <strong>script, prompts, or access link</strong> straight to you — no
          account, no paywall on email delivery.
        </p>

        <EmailCapture
          apiPath="/api/resource"
          resourceSlug={resource.slug}
          successTitle="CHECK YOUR INBOX."
          successDesc={successDesc}
        />

        <div className="micro">AI automation · copy-paste ready · Frankfurt-built</div>
      </section>

      <Footer />
    </>
  );
}
