import type { Metadata } from "next";
import { EmailCapture } from "@/components/EmailCapture";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { ResourcesSection } from "@/components/ResourcesSection";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Footer, TopBar } from "@/components/SiteChrome";
import { homePageJsonLd } from "@/lib/json-ld";
import { createMetadata } from "@/lib/metadata";
import {
  defaultDescription,
  defaultTitle,
  keywords,
} from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  keywords: [...keywords],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homePageJsonLd()} />
      <div className="glow" aria-hidden="true" />
      <TopBar />

      <main id="main-content">
        <section className="wrap hero" aria-labelledby="hero-heading">
          <div className="kicker">Free · No course · No call</div>

          <h1 id="hero-heading">
            EVERY PROMPT.
            <br />
            <span className="stroke">EVERY SCRIPT.</span>
            <br />
            <span className="acid">ONE EMAIL.</span>
          </h1>

          <p className="sub">
            You asked in the comments. This is the whole library —{" "}
            <strong>every prompt, script and workflow</strong> from every video I
            post. Drop your email once, get the new ones automatically.
          </p>

          <EmailCapture />

          <div className="micro">No spam. No funnel. Unsubscribe in one click.</div>
        </section>

        <div className="proof" role="region" aria-label="Founder stats">
          <div className="wrap proof-grid">
            <div className="pcell">
              <div className="pnum">3</div>
              <div className="plabel">Live Products</div>
            </div>
            <div className="pcell">
              <div className="pnum">€2.4K</div>
              <div className="plabel">Current MRR</div>
            </div>
            <div className="pcell">
              <div className="pnum">1</div>
              <div className="plabel">Founder. Solo.</div>
            </div>
            <div className="pcell">
              <div className="pnum">0</div>
              <div className="plabel">Investors</div>
            </div>
          </div>
        </div>

        <RevealOnScroll>
          <section className="wrap who rv" aria-labelledby="about-heading">
            <div className="who-label">{"// Who sent this"}</div>
            <div className="who-body">
              <h2 id="about-heading" className="visually-hidden">
                About MrBilton
              </h2>
              <p>
                I&apos;m Bilton. Solo founder in Frankfurt. I build AI products —{" "}
                <strong>Rackz, Fynteq, ImmoAgent</strong> — and publish the real
                revenue every month.
              </p>
              <p>
                Everything in the library is something I actually run in production.{" "}
                <strong>Not theory. Not a course. Not a guru pitch.</strong> When
                it doesn&apos;t work, I post that too.
              </p>
            </div>
          </section>

          <ResourcesSection />

          <FaqSection />

          <section className="wrap consult rv" aria-labelledby="consult-heading">
            <div className="cbox">
              <div>
                <div id="consult-heading" className="ctitle">
                  WANT IT BUILT FOR YOU?
                </div>
                <div className="cdesc">
                  Automation, AI agents, or a full system for your business. I
                  take on a small number of projects. Tell me what you need.
                </div>
              </div>
              <a href="mailto:hello@mrbilton.com" className="cbtn">
                Get in touch →
              </a>
            </div>
          </section>
        </RevealOnScroll>
      </main>

      <Footer />
    </>
  );
}
