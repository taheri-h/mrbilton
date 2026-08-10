import Link from "next/link";
import { resources } from "@/lib/site-data";

export function ResourcesSection() {
  return (
    <section className="wrap res rv" id="resources">
      <div className="res-head">
        <div className="res-title">EVERYTHING ELSE</div>
        <div className="res-note">Email to download</div>
      </div>

      {resources.map((r) => (
        <Link key={r.slug} href={`/resources/${r.slug}`} className="res-row">
          <div>
            <div className="rname">{r.name}</div>
            <div className="rdesc">{r.description}</div>
          </div>
          <div className={`rprice${r.free ? " free" : ""}`}>{r.price}</div>
          <div className="rarrow">→</div>
        </Link>
      ))}
    </section>
  );
}
