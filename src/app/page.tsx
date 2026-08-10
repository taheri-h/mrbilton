import { EmailCapture } from "@/components/EmailCapture";
import { ResourcesSection } from "@/components/ResourcesSection";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Footer, TopBar } from "@/components/SiteChrome";

export default function HomePage() {
  return (
    <>
      <div className="glow" />
      <TopBar />

      <section className="wrap hero">
        <div className="kicker">Free · No course · No call</div>

        <h1>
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

      <div className="proof">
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
        <section className="wrap who rv">
          <div className="who-label">{"// Who sent this"}</div>
          <div className="who-body">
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

        <section className="wrap consult rv">
          <div className="cbox">
            <div>
              <div className="ctitle">WANT IT BUILT FOR YOU?</div>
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

      <Footer />
    </>
  );
}
