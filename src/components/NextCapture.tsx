"use client";

import { useId, useRef, useState } from "react";
import { profile } from "@/lib/profile";
import { isValidEmail } from "@/lib/validate-email";

const FORMSUBMIT_URL =
  "https://formsubmit.co/ajax/biltontaheri@gmail.com";

type FormSubmitOk = { success?: string; message?: string };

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

    const honey = hpRef.current?.value ?? "";
    if (honey.trim()) {
      setStatus("done");
      setNote("access queued.");
      setValue("");
      return;
    }

    const email = value.trim().toLowerCase();
    if (!email || !isValidEmail(email)) {
      setStatus("error");
      setNote("Enter a valid email.");
      setMailto(`mailto:${profile.email}`);
      return;
    }

    setStatus("loading");
    setNote("");
    setMailto(null);

    try {
      const res = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          _subject: `New mrbilton.com signup: ${email}`,
          _template: "table",
          _captcha: "false",
          _honey: "",
          source: "next",
          signed_up_at: new Date().toISOString(),
        }),
      });

      let data: FormSubmitOk | null = null;
      try {
        data = (await res.json()) as FormSubmitOk;
      } catch {
        data = null;
      }

      if (!res.ok) {
        setStatus("error");
        setNote("Request failed. Use hello below or email direct.");
        setMailto(`mailto:${profile.email}`);
        return;
      }

      setStatus("done");
      setNote(data?.message || data?.success || "access queued.");
      setValue("");
    } catch {
      setStatus("error");
      setNote("Offline. Use hello or email direct.");
      setMailto(`mailto:${profile.email}`);
    }
  }

  return (
    <form className="next-capture" onSubmit={onSubmit} noValidate>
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
        name="_honey"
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