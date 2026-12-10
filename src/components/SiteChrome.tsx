import Link from "next/link";
import { ScrambleLink } from "@/components/ScrambleLink";
import { profile } from "@/lib/profile";

export function TopBar() {
  return (
    <header className="site-shell site-top">
      <Link href="/" className="site-logo">
        {profile.handle}
      </Link>
      <nav className="mono-nav mono-nav-top" aria-label="Page">
        <ScrambleLink href="/#now">now</ScrambleLink>
        <ScrambleLink href="/#ventures">ventures</ScrambleLink>
        <ScrambleLink href="/#places">places</ScrambleLink>
        <ScrambleLink href="/#contact">hello</ScrambleLink>
        <ScrambleLink href="/library">library</ScrambleLink>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="site-shell site-foot-inner">
        <span className="site-muted">© 2026 · {profile.location}</span>
      </div>
    </footer>
  );
}