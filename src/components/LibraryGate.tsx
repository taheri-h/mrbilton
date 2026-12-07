"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmailCapture } from "@/components/EmailCapture";
import { ScriptBody } from "@/components/ScriptBody";
import { isSubscribedClient } from "@/lib/access";
import type { LibraryItem } from "@/lib/site-data";

type Props = {
  items: LibraryItem[];
  apiPath?: "/api/subscribe" | "/api/resource";
  resourceSlug?: string;
  title?: string;
  intro?: string;
  /** Single resource or script page. Hides the generic library header. */
  compact?: boolean;
};

export function LibraryGate({
  items,
  apiPath = "/api/subscribe",
  resourceSlug,
  title = "THE LIBRARY",
  intro = "Every prompt and script from the videos. Enter your email once to unlock the full list on this device.",
  compact = false,
}: Props) {
  const [unlocked, setUnlocked] = useState(false);
  const [ready, setReady] = useState(false);
  const isBlog = items.length === 1 && items[0]?.contentFormat === "blog";

  useEffect(() => {
    setUnlocked(isSubscribedClient());
    setReady(true);
  }, []);

  if (!ready) {
    return null;
  }

  if (!unlocked) {
    return (
      <div className="library-gate">
        <h1 className="library-gate-title">{title}</h1>
        <p className="library-gate-intro">{intro}</p>
        <EmailCapture
          apiPath={apiPath}
          resourceSlug={resourceSlug}
          successTitle="UNLOCKED."
          successDesc={
            <>
              You&apos;re on the list. Loading {isBlog ? "the guide" : "your scripts"} below…
              <br />
              We also emailed you the link for other devices.
            </>
          }
          onSuccess={() => setUnlocked(true)}
        />
        <p className="micro">
          Email is saved to the MrBilton subscriber list. One click unsubscribe
          in every message.
        </p>
      </div>
    );
  }

  return (
    <div className="library-content">
      {!compact ? (
        <div className="library-head">
          <h1 className="library-title">{title}</h1>
          <p className="library-intro">
            Copy-paste prompts, scripts, and workflows. Updated after every video.
          </p>
          <Link href="/#resources" className="back-link">
            ← Downloads &amp; products
          </Link>
        </div>
      ) : null}
      <ul className={`library-list${compact ? " compact" : ""}`}>
        {items.map((item) => (
          <li key={item.id} id={item.id} className="library-item">
            {!compact ? (
              <>
                <div className="library-item-meta">
                  <span className={`library-tag ${item.type}`}>{item.type}</span>
                  {item.fromVideo ? (
                    <span className="library-video">Video: {item.fromVideo}</span>
                  ) : null}
                </div>
                <h2 className="library-item-title">{item.title}</h2>
                <p className="library-item-desc">{item.description}</p>
              </>
            ) : (
              <>
                <div className="kicker blog-kicker">Free guide · unlocked</div>
                <h1 className="library-gate-title">{item.title}</h1>
                <p className="library-gate-intro">{item.description}</p>
              </>
            )}
            <ScriptBody item={item} />
            {item.externalUrl ? (
              <a
                href={item.externalUrl}
                className="library-item-link"
                target="_blank"
                rel="noreferrer"
              >
                Open file →
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
