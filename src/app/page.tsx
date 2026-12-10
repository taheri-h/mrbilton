import type { Metadata } from "next";
import Link from "next/link";
import { HeroSignature } from "@/components/HeroSignature";
import { JsonLd } from "@/components/JsonLd";
import { NowBuilding } from "@/components/NowBuilding";
import { NextCapture } from "@/components/NextCapture";
import { PlacesGlobeLazy } from "@/components/PlacesGlobeLazy";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Footer, TopBar } from "@/components/SiteChrome";
import { homePageJsonLd } from "@/lib/json-ld";
import { createMetadata } from "@/lib/metadata";
import { profile } from "@/lib/profile";
import { defaultDescription, defaultTitle, keywords } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  keywords: [...keywords],
});

const logEntries = profile.roadmap.entries.filter((e) => e.when !== "Now");

export default function HomePage() {
  const r = profile.realto;

  return (
    <>
      <JsonLd data={homePageJsonLd()} />
      <div className="site-grid" aria-hidden="true" />
      <div className="site-ambient" aria-hidden="true" />
      <TopBar />

      <RevealOnScroll>
        <main id="main-content" className="site-shell site-flow">
          <header className="site-hero rv">
            <HeroSignature />
            <NowBuilding />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="site-photo"
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
            />
            <nav className="hero-links" aria-label="Links">
              <p className="hero-links-row mono-nav">
                <a href={`mailto:${profile.email}`}>{profile.contact.helloLabel}</a>
                <Link href="/library">library</Link>
              </p>
              <p className="hero-links-row mono-nav hero-links-social">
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
              </p>
            </nav>
          </header>

          <section className="site-block rv" id="now" aria-labelledby="now-label">
            <h2 id="now-label" className="mono-label">
              Now
            </h2>
            <a className="now-row" href={r.href} target="_blank" rel="noreferrer">
              <span className="now-row-name">{r.name}</span>
              <span className="now-row-desc">{r.line}</span>
              <span className="now-row-meta">{r.status}</span>
              <span className="row-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </section>

          <section
            className="site-block rv"
            id="ventures"
            aria-labelledby="ventures-label"
          >
            <h2 id="ventures-label" className="mono-label">
              {profile.ventures.heading}
            </h2>
            <ul className="index-list">
              {profile.ventures.items.map((item) => (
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
            <div className="ledger-wrap ledger-compact">
              <ol className="ledger">
                {logEntries.map((entry) => (
                  <li key={`${entry.when}-${entry.label}`}>
                    <span className="ledger-when">{entry.when}</span>
                    <span className="ledger-label">{entry.label}</span>
                    <span className="ledger-text">{entry.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="site-block rv" id="places" aria-labelledby="places-heading">
            <h2 id="places-heading" className="mono-label">
              {profile.places.heading}
            </h2>
            <PlacesGlobeLazy />
          </section>

          <section className="site-block rv" id="next" aria-labelledby="next-heading">
            <h2 id="next-heading" className="mono-label">
              {profile.beyond.heading}
            </h2>
            <p className="body-copy body-tight">{profile.beyond.body}</p>
            <NextCapture />
          </section>

          <footer className="site-block rv site-contact" id="contact">
            <a className="contact-hello" href={`mailto:${profile.email}`}>
              {profile.contact.helloLabel}
            </a>
            <p className="site-muted site-muted-tight">
              {profile.location} · mrbilton.com
            </p>
          </footer>
        </main>
      </RevealOnScroll>

      <Footer />
    </>
  );
}