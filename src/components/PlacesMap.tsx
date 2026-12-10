"use client";

import { useId, useState } from "react";
import { profile } from "@/lib/profile";

function project(lon: number, lat: number): { x: number; y: number } {
  return {
    x: ((lon + 180) / 360) * 100,
    y: ((90 - lat) / 180) * 100,
  };
}

export function PlacesMap() {
  const titleId = useId();
  const [active, setActive] = useState<string | null>(null);
  const { places } = profile;
  const activeLabel =
    places.points.find((p) => p.id === active)?.label ?? places.intro;

  return (
    <figure className="places-map places-map-bold" aria-labelledby={titleId}>
      <figcaption id={titleId} className="visually-hidden">
        {places.heading}: {places.intro}
      </figcaption>
      <p className="places-live" aria-live="polite">
        {activeLabel}
      </p>
      <svg
        className="places-svg"
        viewBox="0 0 100 50"
        role="img"
        aria-label={places.intro}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern
            id="places-dots"
            width="1.6"
            height="1.6"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="0.28" cy="0.28" r="0.18" className="places-dot-grid" />
          </pattern>
        </defs>
        <rect
          x="0"
          y="0"
          width="100"
          height="50"
          className="places-ocean"
          fill="url(#places-dots)"
        />
        {places.points.map((point) => {
          const { x, y } = project(point.lon, point.lat);
          const on = active === point.id;
          return (
            <g
              key={point.id}
              className="places-marker"
              onMouseEnter={() => setActive(point.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(point.id)}
              onBlur={() => setActive(null)}
            >
              {on ? (
                <circle
                  cx={x}
                  cy={y}
                  r={2.2}
                  className="places-halo"
                  aria-hidden="true"
                />
              ) : null}
              <circle
                cx={x}
                cy={y}
                r={on ? 1.05 : 0.65}
                className={on ? "places-pin places-pin-on" : "places-pin"}
                tabIndex={0}
                role="button"
                aria-label={point.label}
              />
            </g>
          );
        })}
      </svg>
    </figure>
  );
}