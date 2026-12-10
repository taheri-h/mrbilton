"use client";

import { useEffect, useState } from "react";

export function NowBuilding() {
  const [clock, setClock] = useState("");

  useEffect(() => {
    const format = () => {
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Berlin",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    };
    format();
    const id = window.setInterval(format, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="now-building" aria-live="polite">
      <span className="now-pulse" aria-hidden="true" />
      <span>Now building Realto</span>
      {clock ? (
        <>
          <span className="now-sep" aria-hidden="true">
            ·
          </span>
          <span className="now-time">{clock} Berlin</span>
        </>
      ) : null}
    </p>
  );
}