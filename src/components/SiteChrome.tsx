import Link from "next/link";
import { socialLinks } from "@/lib/site-data";

export function TopBar() {
  return (
    <header className="wrap topbar">
      <Link href="/" className="logo">
        Mr<span>.</span>Bilton
      </Link>
      <p className="badge">
        <span className="pulse" aria-hidden="true" /> Updated after every video
      </p>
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
            <li>
              <a href={socialLinks.tiktok} target="_blank" rel="noreferrer">
                TikTok
              </a>
            </li>
            <li>
              <a href={socialLinks.youtube} target="_blank" rel="noreferrer">
                YouTube
              </a>
            </li>
            <li>
              <a href={socialLinks.x} target="_blank" rel="noreferrer">
                X
              </a>
            </li>
            <li>
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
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
        <span className="foot-copy">© 2026 · Frankfurt, DE</span>
      </div>
    </footer>
  );
}
