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
        <Link href="/#work">work</Link>
        <Link href="/#places">places</Link>
        <Link href="/#contact">hello</Link>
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