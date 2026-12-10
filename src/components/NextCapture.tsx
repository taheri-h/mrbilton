"use client";

import { useId, useRef, useState } from "react";
import { profile } from "@/lib/profile";

type ApiOk = {
  ok: true;
  message?: string;
  mailto?: string;
  contactSynced?: boolean;
};

type ApiErr = { error?: string };

export function NextCapture() {
  const inputId = useId();
  const hpId = useId();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );
  const [note, setNote] = useState("");
  const [mailto, setMailto] = useState<string | null>(null);
  const hpRef = useRef<HTMLInputElement>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    const email = value.trim().toLowerCase();
    if (!email) return;

    setStatus("loading");
    setNote("");
    setMailto(null);

    try {
      const res = await fetch("/api/next-subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          website: hpRef.current?.value ?? "",
        }),
      });
      const data = (await res.json()) as ApiOk | ApiErr;
      if (
        !res.ok ||
        ("ok" in data && (data as { ok?: boolean }).ok === false)
      ) {
        setStatus("error");
        const payload = data as ApiOk & ApiErr;
        setNote(
          payload.message ||
            payload.error ||
            "Request failed. Use hello below or email direct.",
        );
        setMailto(payload.mailto ?? `mailto:${profile.email}`);
        return;
      }
      const ok = data as ApiOk;
      setStatus("done");
      setNote(ok.message ?? "> access queued.");
      if (ok.mailto) setMailto(ok.mailto);
      setValue("");
    } catch {
      setStatus("error");
      setNote("Offline. Use hello or email direct.");
      setMailto(`mailto:${profile.email}`);
    }
  }

  return (
    <form
      className="next-capture"
      onSubmit={onSubmit}
      noValidate
    >
      <label htmlFor={inputId} className="visually-hidden">
        Email for updates on what is next
      </label>
      <div className="next-capture-row" data-status={status}>
        <span className="next-capture-prompt" aria-hidden="true">
          &gt;
        </span>
        <span className="next-capture-label" id={`${inputId}-hint`}>
          {status === "done" ? "queued" : "get updates"}
        </span>
        <input
          id={inputId}
          className="next-capture-input"
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@domain.com"
          aria-describedby={`${inputId}-hint next-capture-status`}
          disabled={status === "loading" || status === "done"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <span className="next-capture-cursor" aria-hidden="true">
          _
        </span>
        <button
          type="submit"
          className="next-capture-submit"
          disabled={status === "loading" || status === "done"}
        >
          {status === "loading" ? "..." : "enter"}
        </button>
      </div>
      <input
        ref={hpRef}
        id={hpId}
        className="next-capture-hp"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        defaultValue=""
      />
      <p
        id="next-capture-status"
        className="next-capture-status"
        role="status"
        aria-live="polite"
      >
        {status === "idle" ? (
          <span className="next-capture-muted">
            request access to what&apos;s next
          </span>
        ) : null}
        {status !== "idle" ? (
          <>
            <span className="next-capture-out">&gt; {note}</span>
            {mailto ? (
              <a className="next-capture-mailto" href={mailto}>
                {profile.contact.helloLabel}
              </a>
            ) : null}
          </>
        ) : null}
      </p>
    </form>
  );
}