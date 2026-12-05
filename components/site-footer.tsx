import Link from "next/link";

import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>© 2026 {site.name}</p>
        <div className="footer-links">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.github} target="_blank" rel="noopener">
            GitHub
          </a>
          <Link href="/writing">Writing</Link>
          <Link href="/bookshelf">Bookshelf</Link>
          <Link href="/projects">Projects</Link>
        </div>
      </div>
    </footer>
  );
}
