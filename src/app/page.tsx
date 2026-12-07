import type { Metadata } from "next";
import Link from "next/link";
import { EmailCapture } from "@/components/EmailCapture";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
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

function PhotoSlot() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="photo-img"
      src={profile.photo.src}
      alt={profile.photo.alt}
      width={profile.photo.width}
      height={profile.photo.height}
    />
  );
}

export default function HomePage() {
  const linkedIn = profile.socials.find((s) => s.label === "LinkedIn");
  const xSocial = profile.socials.find((s) => s.label === "X");

  return (
    <>
      <JsonLd data={homePageJsonLd()} />
      <TopBar note={profile.navNote} />

      <main id="main-content" className="founder-min">
        <section className="wrap min-hero" aria-labelledby="hero-heading">
          <PhotoSlot />
          <div className="min-hero-copy">
            <p className="name-kicker">{profile.fullName}</p>
            <h1 id="hero-heading" className="name-big">
              {profile.shortName}
            </h1>
            <p className="hook-line">{profile.hook}</p>
            <p className="quiet-line">{profile.quietLine}</p>
            <ul className="link-row">
              {profile.socials.map((social) => (
                <li key={social.href}>
                  <a href={social.href} target="_blank" rel="me noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="wrap min-section"
          id="ventures"
          aria-labelledby="ventures-heading"
        >
          <h2 id="ventures-heading" className="min-h2">
            {profile.ventures.heading}
          </h2>
          <p className="min-lead">
            <a href={profile.fynteq.href} target="_blank" rel="noreferrer">
              {profile.fynteq.linkLabel}
            </a>
            . {profile.fynteq.body}
          </p>
          <p className="min-note">{profile.ventures.intro}</p>
          <ul className="venture-lines">
            {profile.ventures.current.map((venture) => (
              <li key={venture.name}>
                <a href={venture.href} target="_blank" rel="noreferrer">
                  {venture.name}
                </a>
                <span>{venture.line}</span>
              </li>
            ))}
          </ul>
          <ol className="changelog" aria-label="Ventures changelog v1 to v7">
            {profile.changelog.entries.map((entry) => (
              <li key={entry.mark}>
                <span className="changelog-mark">{entry.mark}</span>
                <span className="changelog-title">{entry.title}</span>
                <span className="changelog-meta">{entry.meta}</span>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="wrap min-section"
          id="story"
          aria-labelledby="story-heading"
        >
          <h2 id="story-heading" className="min-h2">
            {profile.story.heading}
          </h2>
          <ul className="story-min">
            {profile.story.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section
          className="wrap min-section"
          id="how"
          aria-labelledby="how-heading"
        >
          <h2 id="how-heading" className="min-h2">
            {profile.principles.heading}
          </h2>
          <ul className="principles-min">
            {profile.principles.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="wrap min-section"
          id={profile.library.id}
          aria-labelledby="build-heading"
        >
          <h2 id="build-heading" className="min-h2">
            {profile.build.heading}
          </h2>
          <p className="min-lead">{profile.build.body}</p>
          <p className="min-links">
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
          <div className="min-capture">
            <EmailCapture />
          </div>
          <p className="min-micro">{profile.build.libraryMicro}</p>
        </section>

        <section
          className="wrap min-section"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <h2 id="contact-heading" className="min-h2">
            {profile.contact.heading}
          </h2>
          <p className="min-lead">{profile.contact.body}</p>
          <p className="min-links">
            {linkedIn ? (
              <a href={linkedIn.href} target="_blank" rel="me noreferrer">
                LinkedIn
              </a>
            ) : null}
            {linkedIn && xSocial ? <span aria-hidden="true"> · </span> : null}
            {xSocial ? (
              <a href={xSocial.href} target="_blank" rel="me noreferrer">
                X
              </a>
            ) : null}
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <FaqSection />
        </section>
      </main>

      <Footer />
    </>
  );
}