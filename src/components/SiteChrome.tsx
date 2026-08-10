import Link from "next/link";
import { socialLinks } from "@/lib/site-data";

export function TopBar() {
  return (
    <div className="wrap topbar">
      <Link href="/" className="logo">
        Mr<span>.</span>Bilton
      </Link>
      <div className="badge">
        <span className="pulse" /> Updated after every video
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <Link href="/" className="logo">
          Mr<span>.</span>Bilton
        </Link>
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
        </ul>
        <span className="foot-copy">© 2026 · Frankfurt, DE</span>
      </div>
    </footer>
  );
}
