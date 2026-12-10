"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function scrambleText(to: string, progress: number): string {
  return to
    .split("")
    .map((ch, i) => {
      if (ch === " ") return " ";
      if (progress > i / to.length) return ch;
      return CHARS[Math.floor(Math.random() * CHARS.length)];
    })
    .join("");
}

type Props = {
  href: string;
  children: string;
  className?: string;
};

export function ScrambleLink({ href, children, className }: Props) {
  const [label, setLabel] = useState(children);
  const frame = useRef<number | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const fn = () => {
      reduced.current = mq.matches;
    };
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  const run = useCallback(() => {
    if (reduced.current) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    const target = children.toLowerCase();
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 380);
      setLabel(scrambleText(target, t));
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else setLabel(target);
    };
    frame.current = requestAnimationFrame(tick);
  }, [children]);

  const reset = useCallback(() => {
    if (frame.current) cancelAnimationFrame(frame.current);
    setLabel(children);
  }, [children]);

  const props = {
    className,
    onMouseEnter: run,
    onMouseLeave: reset,
    onFocus: run,
    onBlur: reset,
    children: label,
  };

  if (href.startsWith("#") || href.startsWith("/")) {
    return <Link href={href} {...props} />;
  }

  return <a href={href} {...props} />;
}