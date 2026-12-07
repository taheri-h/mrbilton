"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { markSubscribed } from "@/lib/access";
import { feedItems, stats } from "@/lib/site-data";

const DEFAULT_SUCCESS_DESC = (
  <>
    Library link is in your inbox. Give it about 30 seconds.
    <br />
    Not there? Check spam, then just reply &quot;hey&quot;.
  </>
);

type Props = {
  apiPath?: "/api/subscribe" | "/api/resource";
  resourceSlug?: string;
  successTitle?: string;
  successDesc?: ReactNode;
  onSuccess?: () => void;
};

export function EmailCapture({
  apiPath = "/api/subscribe",
  resourceSlug,
  successTitle = "YOU'RE IN.",
  successDesc = DEFAULT_SUCCESS_DESC,
  onSuccess,
}: Props) {
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedText, setFeedText] = useState("");
  const [promptCount, setPromptCount] = useState(0);
  const [workflowCount, setWorkflowCount] = useState(0);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let idx = 0;
    let ch = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    function tick() {
      const txt = feedItems[idx];
      if (!deleting) {
        ch += 1;
        setFeedText(txt.slice(0, ch));
        if (ch === txt.length) {
          deleting = true;
          timeout = setTimeout(tick, 2000);
          return;
        }
        timeout = setTimeout(tick, 26);
      } else {
        ch -= 1;
        setFeedText(txt.slice(0, ch));
        if (ch === 0) {
          deleting = false;
          idx = (idx + 1) % feedItems.length;
          timeout = setTimeout(tick, 320);
          return;
        }
        timeout = setTimeout(tick, 12);
      }
    }

    timeout = setTimeout(tick, 600);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    function countTo(target: number, setter: (n: number) => void, ms: number) {
      let n = 0;
      const step = target / (ms / 26);
      const t = setInterval(() => {
        n = Math.min(n + step, target);
        setter(Math.round(n));
        if (n >= target) clearInterval(t);
      }, 26);
      return t;
    }
    const a = countTo(stats.prompts, setPromptCount, 900);
    const b = countTo(stats.workflows, setWorkflowCount, 900);
    return () => {
      clearInterval(a);
      clearInterval(b);
    };
  }, []);

  async function submit() {
    const input = emailRef.current;
    if (!input) return;
    const v = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setError(true);
      input.classList.add("invalid");
      setTimeout(() => {
        setError(false);
        input.classList.remove("invalid");
      }, 900);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(apiPath, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          apiPath === "/api/resource"
            ? { email: v, slug: resourceSlug }
            : { email: v },
        ),
      });
      if (!res.ok) {
        setError(true);
        return;
      }
      markSubscribed(v);
      setDone(true);
      onSuccess?.();
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className={`pbox${focused ? " focused" : ""}${error ? " error" : ""}`}
    >
      <div className="pb-bar">
        <span className="pb-dot" />
        <span className="pb-dot" />
        <span className="pb-dot g" />
        <span className="pb-title">mrbilton / the_library</span>
      </div>

      {!done ? (
        <div id="pb-main">
          <div className="pb-feed">
            <div className="feed-head">
              <span className="pulse" /> Inside right now
            </div>
            <div className="feed-line">
              <span className="arrow">→</span>
              <span>{feedText}</span>
              <span className="caret" />
            </div>
            <div className="feed-count">
              <b>{promptCount}</b> prompts · <b>{workflowCount}</b> workflows ·
              all copy-paste ready
            </div>
          </div>

          <div className="pb-row">
            <span className="pb-prefix">&gt;</span>
            <input
              ref={emailRef}
              className="pb-input"
              type="email"
              placeholder="your@email.com"
              autoComplete="email"
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submit();
              }}
            />
            <button
              type="button"
              className="pb-send"
              disabled={loading}
              onClick={submit}
            >
              {loading ? "Sending..." : "Send it →"}
            </button>
          </div>
        </div>
      ) : (
        <div className="pb-done">
          <div className="done-mark">✓</div>
          <div className="done-title">{successTitle}</div>
          <div className="done-desc">{successDesc}</div>
          {apiPath === "/api/subscribe" ? (
            <Link href="/library" className="library-open-link">
              Open the library →
            </Link>
          ) : null}
        </div>
      )}
    </div>
  );
}
