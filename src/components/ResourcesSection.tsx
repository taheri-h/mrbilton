import Link from "next/link";
import { resources } from "@/lib/site-data";

export function ResourcesSection({
  title,
  note,
}: {
  title: string;
  note: string;
}) {
  return (
    <section className="res" id="resources">
      <div className="res-head">
        <h3 className="res-title">{title}</h3>
        <div className="res-note">{note}</div>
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
