import Link from "next/link";
import { profile } from "@/lib/profile";

export function TopBar() {
  return (
    <header className="site-shell site-top">
      <Link href="/" className="site-logo">
        {profile.shortName}
      </Link>
      <nav className="mono-nav mono-nav-top" aria-label="Page">
        <Link href="/#now">now</Link>
        <span aria-hidden="true">·</span>
        <Link href="/#work">work</Link>
        <span aria-hidden="true">·</span>
        <Link href="/#places">places</Link>
        <span aria-hidden="true">·</span>
        <Link href="/#contact">hello</Link>
        <span aria-hidden="true">·</span>
        <Link href="/library">library</Link>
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