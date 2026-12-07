import type { Metadata } from "next";
import Link from "next/link";
import { EmailCapture } from "@/components/EmailCapture";
import { FaqSection } from "@/components/FaqSection";
import { GitHubActivity } from "@/components/GitHubActivity";
import { JsonLd } from "@/components/JsonLd";
import { ResourcesSection } from "@/components/ResourcesSection";
import { RevealOnScroll } from "@/components/RevealOnScroll";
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

function MarqueeSet({ copy }: { copy: string }) {
  return (
    <div className="marquee-set">
      {profile.domains.map((domain) => (
        <span key={`${copy}-${domain}`} className="marquee-item">
          {domain}
        </span>
      ))}
    </div>
  );
}

function DomainMarquee() {
  return (
    <div className="marquee">
      <p className="visually-hidden">{profile.domains.join(", ")}</p>
      <div className="marquee-track" aria-hidden="true">
        <MarqueeSet copy="a" />
        <MarqueeSet copy="b" />
      </div>
    </div>
  );
}

export default function HomePage() {
  const x = profile.building.x;
  const linkedIn = profile.socials.find((social) => social.label === "LinkedIn");
  const xSocial = profile.socials.find((social) => social.label === "X");

  return (
    <>
      <JsonLd data={homePageJsonLd()} />
      <div className="glow" aria-hidden="true" />
      <TopBar note={profile.navNote} />

      <RevealOnScroll>
      <main id="main-content">
        <section className="wrap hook-block rv" aria-labelledby="hero-heading">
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

        <DomainMarquee />

        <section className="proof rv" aria-labelledby="record-heading">
          <h2 id="record-heading" className="visually-hidden">
            {profile.proof.heading}
          </h2>
          <div className="wrap proof-grid">
            {profile.proof.stats.map((stat) => (
              <div className="pcell" key={stat.label}>
                <div className="pnum">{stat.value}</div>
                <div className="plabel">{stat.label}</div>
              </div>
            ))}
          </div>
          <p className="wrap record-note">
            {profile.proof.cities}. {profile.proof.school} {profile.proof.cohort}
          </p>
        </section>

        <section
          className="wrap founder-section rv"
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
          className="wrap founder-section rv"
          id="principles"
          aria-labelledby="principles-heading"
        >
          <h2 id="principles-heading" className="section-label">
            {profile.principles.heading}
          </h2>
          <div className="principle-grid">
            {profile.principles.items.map((item) => (
              <article className="principle" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="wrap founder-section rv"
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
        </section>

        <section
          className="wrap founder-section rv"
          id="log"
          aria-labelledby="log-heading"
        >
          <h2 id="log-heading" className="section-label">
            {profile.log.heading}
          </h2>
          <p className="section-note">{profile.log.note}</p>
          <ol className="log-list">
            {profile.log.entries.map((entry) => (
              <li className="log-item" key={`${entry.mark}-${entry.title}`}>
                <span
                  className={`log-mark${entry.mark.startsWith("v") ? " is-version" : ""}`}
                >
                  {entry.mark}
                </span>
                <div>
                  <div className="log-head">
                    <h3>{entry.title}</h3>
                    <span>{entry.meta}</span>
                  </div>
                  <p>{entry.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="wrap founder-section rv"
          id="stack"
          aria-labelledby="stack-heading"
        >
          <h2 id="stack-heading" className="section-label">
            {profile.stack.heading}
          </h2>
          <ul className="stack-row">
            {profile.stack.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section
          className="wrap founder-section rv"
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
          className="wrap founder-section rv"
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
          className="wrap founder-section rv"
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

        <section
          className="wrap founder-section rv"
          id="follow"
          aria-labelledby="follow-heading"
        >
          <h2 id="follow-heading" className="section-label">
            {profile.follow.heading}
          </h2>
          <p className="section-note">{profile.follow.body}</p>
          <ul className="social-row follow-row">
            {linkedIn ? (
              <li>
                <a href={linkedIn.href} target="_blank" rel="me noreferrer">
                  {linkedIn.label}
                </a>
              </li>
            ) : null}
            {xSocial ? (
              <li>
                <a href={xSocial.href} target="_blank" rel="me noreferrer">
                  {xSocial.label}
                </a>
              </li>
            ) : null}
          </ul>
          <p className="follow-mail">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </section>

        <FaqSection />
      </main>
      </RevealOnScroll>

      <Footer />
    </>
  );
}
