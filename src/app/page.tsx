import type { Metadata } from "next";
import Link from "next/link";
import { EmailCapture } from "@/components/EmailCapture";
import { FaqSection } from "@/components/FaqSection";
import { GitHubActivity } from "@/components/GitHubActivity";
import { JsonLd } from "@/components/JsonLd";
import { ResourcesSection } from "@/components/ResourcesSection";
import { Footer, TopBar } from "@/components/SiteChrome";
import { homePageJsonLd } from "@/lib/json-ld";
import { createMetadata } from "@/lib/metadata";
import {
  isPlaceholder,
  linkHost,
  profile,
  startups,
  type Startup,
} from "@/lib/profile";
import { defaultDescription, defaultTitle, keywords } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  keywords: [...keywords],
});

function PhotoSlot() {
  if (profile.photo.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="photo-img"
        src={profile.photo.src}
        alt={profile.photo.alt}
        width={148}
        height={184}
      />
    );
  }

  return (
    <div className="photo-slot" role="img" aria-label={profile.photo.alt}>
      <span className="photo-initials" aria-hidden="true">
        {profile.photo.initials}
      </span>
    </div>
  );
}

function StartupCard({ startup }: { startup: Startup }) {
  const className = `startup-card${startup.earlier ? " earlier" : ""}`;
  const body = (
    <>
      <div className="startup-top">
        <h3 className="startup-name">{startup.name}</h3>
        <span
          className={`status-badge${isPlaceholder(startup.status) ? " placeholder" : ""}`}
        >
          {startup.status}
        </span>
      </div>
      <p
        className={`startup-summary${isPlaceholder(startup.summary) ? " placeholder-copy" : ""}`}
      >
        {startup.summary}
      </p>
      {startup.detail ? <p className="startup-detail">{startup.detail}</p> : null}
      {startup.metric ? (
        <p
          className={`startup-metric${isPlaceholder(startup.metric) ? " placeholder-copy" : ""}`}
        >
          {startup.metric}
        </p>
      ) : null}
      {startup.href ? (
        <p className="startup-link">{linkHost(startup.href)}</p>
      ) : startup.missingLink ? (
        <p className="startup-link">{startup.missingLink}</p>
      ) : null}
    </>
  );

  if (!startup.href) {
    return <article className={className}>{body}</article>;
  }

  return (
    <a className={className} href={startup.href} target="_blank" rel="noreferrer">
      {body}
    </a>
  );
}

export default function HomePage() {
  const x = profile.building.x;

  return (
    <>
      <JsonLd data={homePageJsonLd()} />
      <div className="glow" aria-hidden="true" />
      <TopBar note={profile.navNote} />

      <main id="main-content">
        <section className="wrap hook-block" aria-labelledby="hero-heading">
          <PhotoSlot />
          <div>
            <p className="name-kicker">{profile.fullName}</p>
            <h1 id="hero-heading" className="name-big">
              {profile.shortName}
            </h1>
            <p className="hook-line">{profile.hook}</p>
            <ul className="social-row">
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
          className="wrap founder-section"
          id="startups"
          aria-labelledby="startups-heading"
        >
          <h2 id="startups-heading" className="section-label">
            {profile.startups.heading}
          </h2>
          {profile.startups.note ? (
            <p className="section-note">{profile.startups.note}</p>
          ) : null}
          <div className="startup-grid">
            {startups.map((startup) => (
              <StartupCard key={startup.name} startup={startup} />
            ))}
          </div>
        </section>

        <section
          className="wrap founder-section"
          id="story"
          aria-labelledby="story-heading"
        >
          <h2 id="story-heading" className="section-label">
            {profile.story.heading}
          </h2>
          <ul className="story-list">
            {profile.story.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="path">
            <h3 className="path-label">{profile.story.pathHeading}</h3>
            <ol className="path-list">
              {profile.story.path.map((item) => (
                <li key={`${item.years}-${item.text}`}>
                  <span className="path-years">{item.years}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="wrap founder-section"
          id="building"
          aria-labelledby="building-heading"
        >
          <h2 id="building-heading" className="section-label">
            {profile.building.heading}
          </h2>
          <p className="section-note">{profile.building.intro}</p>
          <div className="build-grid">
            <GitHubActivity />
            <article className="panel" aria-labelledby="x-heading">
              <h3 id="x-heading" className="panel-title">
                {x.heading}
              </h3>
              <p className="panel-copy">{x.body}</p>
              <a
                className="text-link"
                href={x.href}
                target="_blank"
                rel="me noreferrer"
              >
                {x.linkLabel}
              </a>
            </article>
          </div>
        </section>

        <section
          className="wrap founder-section"
          id={profile.library.id}
          aria-labelledby="library-heading"
        >
          <p className="kicker library-kicker">{profile.library.kicker}</p>
          <h2 id="library-heading" className="section-label">
            {profile.library.heading}
          </h2>
          <p className="section-note library-lead">{profile.library.body}</p>
          <EmailCapture />
          <p className="micro library-micro">{profile.library.micro}</p>
          <p className="library-open">
            <Link href="/library">{profile.library.openLabel}</Link>
          </p>
          <ResourcesSection
            title={profile.library.resourcesTitle}
            note={profile.library.resourcesNote}
          />
        </section>

        <section
          className="wrap founder-section"
          id="personal"
          aria-labelledby="personal-heading"
        >
          <h2 id="personal-heading" className="section-label">
            {profile.personal.heading}
          </h2>
          <ul className="story-list">
            {profile.personal.lines.map((line) => (
              <li
                key={line}
                className={isPlaceholder(line) ? "placeholder-copy" : undefined}
              >
                {line}
              </li>
            ))}
          </ul>
        </section>

        <FaqSection />
      </main>

      <Footer />
    </>
  );
}
