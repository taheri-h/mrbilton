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

  return (
    <figure className="places-map" aria-labelledby={titleId}>
      <figcaption id={titleId} className="visually-hidden">
        {places.heading}: {places.intro}
      </figcaption>
      <p className="places-intro">{places.intro}</p>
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
            width="2"
            height="2"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="0.35" cy="0.35" r="0.22" className="places-dot-grid" />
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
              <circle
                cx={x}
                cy={y}
                r={on ? 1.1 : 0.75}
                className={on ? "places-pin places-pin-on" : "places-pin"}
                tabIndex={0}
                role="button"
                aria-label={point.label}
              />
              {on ? (
                <text
                  x={x}
                  y={y - 2.2}
                  textAnchor="middle"
                  className="places-label"
                >
                  {point.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
      <ul className="places-legend" aria-hidden="true">
        {places.points.map((point) => (
          <li
            key={point.id}
            className={
              active === point.id ? "places-legend-item is-on" : "places-legend-item"
            }
          >
            {point.label}
          </li>
        ))}
      </ul>
    </figure>
  );
}