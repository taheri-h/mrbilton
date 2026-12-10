import { profile } from "@/lib/profile";

export function PlacesGlobeFallback() {
  const { places } = profile;
  return (
    <figure className="globe-fallback" aria-label={places.intro}>
      <p className="globe-fallback-intro">{places.intro}</p>
      <ul className="globe-fallback-list">
        {places.points.map((p) => (
          <li key={p.id}>
            <span className="globe-fallback-dot" aria-hidden="true" />
            {p.label}
          </li>
        ))}
      </ul>
      <p className="globe-fallback-note">Static map. Enable motion for the live globe.</p>
    </figure>
  );
}