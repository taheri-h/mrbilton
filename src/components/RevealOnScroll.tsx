"use client";

import { useEffect } from "react";

export function RevealOnScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    document.documentElement.classList.add("js");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0 },
    );
    document.querySelectorAll(".rv").forEach((el) => obs.observe(el));
    return () => {
      obs.disconnect();
      document.documentElement.classList.remove("js");
    };
  }, []);

  return <>{children}</>;
}
