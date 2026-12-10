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
  const r = profile.realto;

  return (
    <>
      <JsonLd data={homePageJsonLd()} />
      <TopBar note={profile.navNote} />

      <main id="main-content" className="founder-page">
        <section className="wrap realto-hero" id="realto" aria-labelledby="hero-heading">
          <div className="realto-hero-grid">
            <div className="realto-hero-copy">
              <p className="founder-kicker">{profile.fullName}</p>
              <h1 id="hero-heading" className="realto-title">
                {r.name}
              </h1>
              <p className="realto-tagline">{r.tagline}</p>
              <p className="realto-lead">{r.lead}</p>
              <p className="realto-founder">{r.founderNote}</p>
              <p className="realto-status">{r.status}</p>
              <p className="realto-cta">
                <a href={r.href} target="_blank" rel="noreferrer">
                  {r.linkLabel}
                </a>
              </p>
            </div>
            <aside className="founder-card" aria-label="Founder">
              <PhotoSlot />
              <p className="founder-name">{profile.fullName}</p>
              <p className="founder-role">{profile.productOwnerRole}</p>
              <p className="founder-hook">{profile.hook}</p>
              <ul className="link-row">
                {profile.socials.map((social) => (
                  <li key={social.href}>
                    <a href={social.href} target="_blank" rel="me noreferrer">
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section
          className="wrap page-section"
          id="journey"
          aria-labelledby="journey-heading"
        >
          <h2 id="journey-heading" className="section-title">
            {profile.journey.heading}
          </h2>
          <p className="section-lead">{profile.journey.intro}</p>
          <ol className="journey-list">
            {profile.journey.entries.map((entry) => (
              <li key={`${entry.when}-${entry.title}`}>
                <span className="journey-when">{entry.when}</span>
                <div>
                  <h3 className="journey-title">{entry.title}</h3>
                  <p>{entry.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="wrap page-section"
          id="story"
          aria-labelledby="story-heading"
        >
          <h2 id="story-heading" className="section-title">
            {profile.story.heading}
          </h2>
          <ul className="story-min">
            {profile.story.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section
          className="wrap page-section"
          id="ventures"
          aria-labelledby="ventures-heading"
        >
          <h2 id="ventures-heading" className="section-title">
            {profile.secondary.heading}
          </h2>
          <p className="section-lead">{profile.secondary.intro}</p>
          <ul className="venture-lines">
            {profile.secondary.items.map((venture) => (
              <li key={venture.name}>
                <a href={venture.href} target="_blank" rel="noreferrer">
                  {venture.name}
                </a>
                <span>{venture.line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="wrap page-section"
          id="how"
          aria-labelledby="how-heading"
        >
          <h2 id="how-heading" className="section-title">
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
          className="wrap page-section"
          id={profile.library.id}
          aria-labelledby="build-heading"
        >
          <h2 id="build-heading" className="section-title">
            {profile.build.heading}
          </h2>
          <p className="section-lead">{profile.build.body}</p>
          <p className="inline-links">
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
          <p className="section-micro">{profile.build.libraryMicro}</p>
        </section>

        <section
          className="wrap page-section"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <h2 id="contact-heading" className="section-title">
            {profile.contact.heading}
          </h2>
          <p className="section-lead">{profile.contact.body}</p>
          <p className="inline-links">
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