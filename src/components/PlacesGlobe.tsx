"use client";

import createGlobe from "cobe";
import { useEffect, useId, useRef, useState } from "react";
import { projectLatLng } from "@/lib/globe-math";
import { profile } from "@/lib/profile";

const ARC_PAIRS: [string, string][] = [
  ["socal", "sf"],
  ["socal", "miami"],
  ["miami", "sf"],
  ["sf", "nl"],
  ["nl", "frankfurt"],
  ["frankfurt", "dubai"],
  ["dubai", "kl"],
  ["dubai", "socal"],
];

function webglAvailable(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl") ?? c.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

export default function PlacesGlobe() {
  const titleId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phiRef = useRef(0.9);
  const thetaRef = useRef(0.22);
  const dragRef = useRef<{ x: number; y: number; phi: number } | null>(null);
  const motionRef = useRef(true);
  const [active, setActive] = useState<string | null>(null);
  const [size, setSize] = useState(320);

  const points = profile.places.points;
  const pointById = Object.fromEntries(points.map((p) => [p.id, p]));

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setMotion = () => {
      motionRef.current = !mq.matches;
    };
    setMotion();
    mq.addEventListener("change", setMotion);
    return () => mq.removeEventListener("change", setMotion);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => {
      setSize(Math.min(420, Math.max(260, wrap.clientWidth)));
    });
    ro.observe(wrap);
    setSize(Math.min(420, Math.max(260, wrap.clientWidth)));
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !webglAvailable()) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let frameId = 0;

    const arcs = () =>
      ARC_PAIRS.map(([a, b]) => ({
        from: [pointById[a].lat, pointById[a].lon] as [number, number],
        to: [pointById[b].lat, pointById[b].lon] as [number, number],
      }));

    const markers = () =>
      points.map((p) => ({
        location: [p.lat, p.lon] as [number, number],
        size: active === p.id ? 0.08 : 0.058,
      }));

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: size * dpr,
      height: size * dpr,
      phi: phiRef.current,
      theta: thetaRef.current,
      dark: 1,
      diffuse: 1.12,
      mapSamples: 14000,
      mapBrightness: 5,
      mapBaseBrightness: 0.02,
      baseColor: [0.06, 0.06, 0.055],
      markerColor: [0.83, 1, 0.29],
      glowColor: [0.12, 0.14, 0.08],
      arcColor: [0.83, 1, 0.29],
      arcWidth: 0.35,
      arcs: arcs(),
      markers: markers(),
    });

    const tick = () => {
      if (motionRef.current && !dragRef.current) {
        phiRef.current += 0.004;
      }
      globe.update({
        phi: phiRef.current,
        theta: thetaRef.current,
        width: size * dpr,
        height: size * dpr,
        arcs: arcs(),
        markers: markers(),
      });
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      globe.destroy();
    };
  }, [active, size, points, pointById]);

  const pickMarker = (clientX: number, clientY: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    let best: string | null = null;
    let bestD = 22;
    for (const p of points) {
      const proj = projectLatLng(
        { lat: p.lat, lon: p.lon },
        phiRef.current,
        thetaRef.current,
        size,
      );
      if (!proj) continue;
      const d = Math.hypot(proj.x - x, proj.y - y);
      if (d < bestD) {
        bestD = d;
        best = p.id;
      }
    }
    setActive(best);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { x: e.clientX, y: e.clientY, phi: phiRef.current };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragRef.current) {
      const dx = e.clientX - dragRef.current.x;
      phiRef.current = dragRef.current.phi + dx * 0.008;
      return;
    }
    pickMarker(e.clientX, e.clientY);
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  const label =
    points.find((p) => p.id === active)?.label ?? profile.places.intro;

  return (
    <figure className="globe-wrap" aria-labelledby={titleId}>
      <figcaption id={titleId} className="visually-hidden">
        {profile.places.heading}: {profile.places.intro}
      </figcaption>
      <p className="globe-live mono-nav" aria-live="polite">
        {label}
      </p>
      <div
        ref={wrapRef}
        className="globe-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => {
          dragRef.current = null;
          setActive(null);
        }}
      >
        <canvas ref={canvasRef} className="globe-canvas" aria-hidden="true" />
      </div>
      <p className="globe-hint">Drag to rotate. Hover pins for labels.</p>
    </figure>
  );
}