import type { Metadata } from "next";
import Link from "next/link";
import { EmailCapture } from "@/components/EmailCapture";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { NowBuilding } from "@/components/NowBuilding";
import { PlacesMap } from "@/components/PlacesMap";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Footer, TopBar } from "@/components/SiteChrome";
import { homePageJsonLd } from "@/lib/json-ld";
import { createMetadata } from "@/lib/metadata";
import { profile, linkHost } from "@/lib/profile";
import { defaultDescription, defaultTitle, keywords } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  keywords: [...keywords],
});

export default function HomePage() {
  const r = profile.realto;

  return (
    <>
      <JsonLd data={homePageJsonLd()} />
      <div className="site-grid" aria-hidden="true" />
      <TopBar />

      <RevealOnScroll>
        <main id="main-content" className="site-shell">
          <header className="site-hero rv">
            <NowBuilding />
            <div className="hero-moment">
              <h1 className="hero-display">
                <a href={r.href} target="_blank" rel="noreferrer">
                  {r.name}
                </a>
              </h1>
              <p className="hero-identity">
                {profile.fullName}
                <span className="hero-dot" aria-hidden="true">
                  ·
                </span>
                founder
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="site-photo"
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
            />
            <p className="intro-lead">{profile.introLead}</p>
            <p className="intro-proof">{profile.proofLine}</p>
            <nav className="mono-nav" aria-label="Links">
              <a href={`mailto:${profile.email}`}>{profile.contact.helloLabel}</a>
              <span aria-hidden="true">·</span>
              {profile.socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="me noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </nav>
          </header>

          <section className="site-block rv" id="realto" aria-labelledby="focus-label">
            <h2 id="focus-label" className="mono-label">
              Focus
            </h2>
            <div className="focus-card">
              <div className="focus-top">
                <span className="status-pill">{r.status}</span>
              </div>
              <p className="focus-tagline">{r.tagline}</p>
              <p className="focus-line">{r.line}</p>
              <p className="focus-meta">{r.roleLine}</p>
              <a className="focus-link" href={r.href} target="_blank" rel="noreferrer">
                {linkHost(r.href)}
                <span className="row-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </section>

          <section className="site-block rv" id="roadmap" aria-labelledby="roadmap-heading">
            <h2 id="roadmap-heading" className="mono-label">
              {profile.roadmap.heading}
            </h2>
            <p className="site-muted">{profile.roadmap.intro}</p>
            <div className="ledger-wrap">
              <div className="ledger-head" aria-hidden="true">
                <span>When</span>
                <span>What</span>
                <span>Note</span>
              </div>
              <ol className="ledger">
                {profile.roadmap.entries.map((entry) => (
                  <li key={`${entry.when}-${entry.label}`}>
                    <span className="ledger-when">{entry.when}</span>
                    <span className="ledger-label">{entry.label}</span>
                    <span className="ledger-text">{entry.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="site-block rv" id="more" aria-labelledby="more-heading">
            <h2 id="more-heading" className="mono-label">
              {profile.moreProjects.heading}
            </h2>
            <ul className="index-list">
              {profile.moreProjects.items.map((item) => (
                <li key={item.name}>
                  {item.href ? (
                    <a
                      className="index-row"
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="index-name">{item.name}</span>
                      <span className="index-desc">{item.line}</span>
                      <span className="index-meta">{item.status}</span>
                      <span className="row-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <div className="index-row index-row-static">
                      <span className="index-name">{item.name}</span>
                      <span className="index-desc">{item.line}</span>
                      <span className="index-meta">{item.status}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="site-block rv" id="library" aria-labelledby="library-heading">
            <h2 id="library-heading" className="mono-label">
              {profile.build.heading}
            </h2>
            <p className="body-copy">{profile.build.body}</p>
            <p className="mono-nav mono-nav-inline">
              <a href={profile.build.github.href} target="_blank" rel="me noreferrer">
                {profile.build.github.label}
              </a>
              <span aria-hidden="true">·</span>
              <a href={profile.build.x.href} target="_blank" rel="me noreferrer">
                {profile.build.x.label}
              </a>
              <span aria-hidden="true">·</span>
              <Link href="/library">{profile.build.libraryLabel}</Link>
            </p>
            <div className="site-capture">
              <EmailCapture />
            </div>
            <p className="site-muted">{profile.build.libraryMicro}</p>
          </section>

          <section className="site-block rv" id="places" aria-labelledby="places-heading">
            <h2 id="places-heading" className="mono-label">
              {profile.places.heading}
            </h2>
            <PlacesMap />
          </section>

          <section className="site-block rv" id="beyond" aria-labelledby="beyond-heading">
            <h2 id="beyond-heading" className="mono-label">
              {profile.beyond.heading}
            </h2>
            <p className="body-copy">{profile.beyond.body}</p>
          </section>

          <footer className="site-block rv site-contact" id="contact">
            <p className="body-copy">{profile.contact.body}</p>
            <p className="mono-nav mono-nav-inline">
              <a className="contact-hello" href={`mailto:${profile.email}`}>
                {profile.contact.helloLabel}
              </a>
            </p>
            <FaqSection />
          </footer>
        </main>
      </RevealOnScroll>

      <Footer />
    </>
  );
}