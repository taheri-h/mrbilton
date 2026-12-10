import Link from "next/link";
import { profile } from "@/lib/profile";

export function TopBar({ note }: { note?: string }) {
  return (
    <header className="wrap topbar">
      <Link href="/" className="logo">
        Mr<span>.</span>Bilton
      </Link>
      <nav className="top-nav" aria-label="Page">
        <Link href="/#realto">Realto</Link>
        <Link href="/#ventures">More</Link>
        <Link href="/library">Library</Link>
        {note ? (
          <p className="badge">
            <span className="pulse" aria-hidden="true" /> {note}
          </p>
        ) : null}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <Link href="/" className="logo">
          Mr<span>.</span>Bilton
        </Link>
        <nav aria-label="Social and site links">
          <ul className="foot-links">
            {profile.socials.map((social) => (
              <li key={social.href}>
                <a href={social.href} target="_blank" rel="me noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/library">Library</Link>
            </li>
            <li>
              <Link href="/llms.txt">LLMs.txt</Link>
            </li>
            <li>
              <Link href="/#faq">FAQ</Link>
            </li>
          </ul>
        </nav>
        <span className="foot-copy">© 2026 · {profile.location}</span>
      </div>
    </footer>
  );
}
