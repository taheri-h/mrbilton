import Link from "next/link";
import { profile } from "@/lib/profile";

export function TopBar() {
  return (
    <header className="site-column site-top">
      <Link href="/" className="site-logo">
        {profile.shortName}
      </Link>
      <nav className="site-top-nav" aria-label="Page">
        <Link href="/#realto">Realto</Link>
        <Link href="/library">Library</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="site-column site-foot-inner">
        <span className="site-muted">© 2026 · {profile.location}</span>
        <Link href="/llms.txt" className="site-foot-link">
          llms.txt
        </Link>
      </div>
    </footer>
  );
}