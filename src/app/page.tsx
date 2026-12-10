import type { Metadata } from "next";
import Link from "next/link";
import { EmailCapture } from "@/components/EmailCapture";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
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
      <TopBar />

      <RevealOnScroll>
        <main id="main-content" className="site-column">
          <header className="site-intro rv">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="site-photo"
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
            />
            <h1 className="site-name">{profile.shortName}</h1>
            <p className="site-hook">{profile.hook}</p>
            {profile.intro.map((line) => (
              <p className="site-line" key={line}>
                {line}
              </p>
            ))}
            <ul className="site-social">
              {profile.socials.map((social) => (
                <li key={social.href}>
                  <a href={social.href} target="_blank" rel="me noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <section className="site-block rv" id="realto" aria-labelledby="realto-label">
            <div className="project-focus">
              <h2 id="realto-label" className="visually-hidden">
                {r.name}
              </h2>
              <div className="project-row project-row-focus">
                <a className="project-name" href={r.href} target="_blank" rel="noreferrer">
                  {r.name}
                </a>
                <span className="project-status">{r.status}</span>
              </div>
              <p className="project-tagline">{r.tagline}</p>
              <p className="project-line">{r.line}</p>
              <p className="project-meta">{r.roleLine}</p>
              <p className="project-url">
                <a href={r.href} target="_blank" rel="noreferrer">
                  {linkHost(r.href)}
                </a>
              </p>
            </div>
          </section>

          <section className="site-block rv" id="roadmap" aria-labelledby="roadmap-heading">
            <h2 id="roadmap-heading" className="site-label">
              {profile.roadmap.heading}
            </h2>
            <p className="site-muted">{profile.roadmap.intro}</p>
            <ol className="roadmap">
              {profile.roadmap.entries.map((entry) => (
                <li key={`${entry.when}-${entry.label}`}>
                  <span className="roadmap-when">{entry.when}</span>
                  <span className="roadmap-label">{entry.label}</span>
                  <p className="roadmap-text">{entry.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="site-block rv" id="more" aria-labelledby="more-heading">
            <h2 id="more-heading" className="site-label">
              {profile.moreProjects.heading}
            </h2>
            <ul className="project-list">
              {profile.moreProjects.items.map((item) => (
                <li key={item.name}>
                  <div className="project-row">
                    <a className="project-name" href={item.href} target="_blank" rel="noreferrer">
                      {item.name}
                    </a>
                    <span className="project-status">{item.status}</span>
                  </div>
                  <p className="project-line">{item.line}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="site-block rv" id="library" aria-labelledby="library-heading">
            <h2 id="library-heading" className="site-label">
              {profile.build.heading}
            </h2>
            <p className="site-line">{profile.build.body}</p>
            <p className="site-links">
              <a href={profile.build.github.href} target="_blank" rel="me noreferrer">
                {profile.build.github.label}
              </a>
              <span aria-hidden="true"> · </span>
              <a href={profile.build.x.href} target="_blank" rel="me noreferrer">
                {profile.build.x.label}
              </a>
              <span aria-hidden="true"> · </span>
              <Link href="/library">{profile.build.libraryLabel}</Link>
            </p>
            <div className="site-capture">
              <EmailCapture />
            </div>
            <p className="site-muted">{profile.build.libraryMicro}</p>
          </section>

          <footer className="site-block rv site-contact" id="contact">
            <p className="site-line">{profile.contact.body}</p>
            <p className="site-links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <FaqSection />
          </footer>
        </main>
      </RevealOnScroll>

      <Footer />
    </>
  );
}