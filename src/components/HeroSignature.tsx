"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/lib/profile";

export function HeroSignature() {
  const wrap = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0.5, y: 0.35 });
  const [motionOk, setMotionOk] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionOk(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (!motionOk || !wrap.current) return;
      const r = wrap.current.getBoundingClientRect();
      setPos({
        x: (e.clientX - r.left) / r.width,
        y: (e.clientY - r.top) / r.height,
      });
    },
    [motionOk],
  );

  const reset = useCallback(() => {
    setPos({ x: 0.5, y: 0.35 });
  }, []);

  const style =
    motionOk && wrap.current
      ? ({
          "--sig-x": `${pos.x * 100}%`,
          "--sig-y": `${pos.y * 100}%`,
        } as React.CSSProperties)
      : undefined;

  return (
    <div
      ref={wrap}
      className="sig-wrap"
      style={style}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <p className="sig-stack" aria-hidden="true">
        <span>MR</span>
        <span>BILTON</span>
      </p>
      <h1 className="sig-title">
        <span className="sig-title-base">{profile.shortName}</span>
        <span className="sig-title-glow" aria-hidden="true">
          {profile.shortName}
        </span>
      </h1>
      <p className="sig-handle">{profile.handle}</p>
      <p className="sig-identity">{profile.identityLine}</p>
    </div>
  );
}