"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { PlacesGlobeFallback } from "@/components/PlacesGlobeFallback";

const PlacesGlobe = dynamic(() => import("@/components/PlacesGlobe"), {
  ssr: false,
  loading: () => <PlacesGlobeFallback />,
});

function canUseGlobe(): boolean {
  if (typeof window === "undefined") return false;
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (mq.matches) return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl") ?? c.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

export function PlacesGlobeLazy() {
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(canUseGlobe());
    setReady(true);
  }, []);

  if (!ready) return <PlacesGlobeFallback />;
  if (!enabled) return <PlacesGlobeFallback />;
  return <PlacesGlobe />;
}