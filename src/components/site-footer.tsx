import Link from "next/link";
import { site, version } from "@/content/aello";
import { ArrowUpRight } from "./icons";
import { Wordmark } from "./marks";

const loopLinks = [
  ["Blueprint", "#blueprint"],
  ["Env", "#env"],
  ["Handoff", "#handoff"],
  ["Sync", "#sync"],
  ["Mirror", "#mirror"],
  ["Next desk", "#next-desk"],
];

const sheetLinks = [
  ["The loop — A-00", "/#loop"],
  ["Commands — A-01", "/commands/"],
  ["Inside — A-02", "/inside/"],
  ["Roles — A-03", "/roles/"],
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <div className="shell">
        <h2 id="footer-title" className="sr-only">
          aello — site footer
        </h2>
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="site-logo footer-logo" href="/" aria-label="aello — home">
              <Wordmark />
            </Link>
            <p className="footer-motto">One repo. Many rooms.</p>
            <p className="footer-tag">
              A Rust CLI for Claude Code.
              <br />
              Room 01 on the 8th floor.
            </p>
            <p className="footer-family">
              <a href={site.homepage} target="_blank" rel="noopener noreferrer">
                8thFloorHQ
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <span aria-hidden="true"> / </span>
              <a href={site.sibling} target="_blank" rel="noopener noreferrer">
                8image
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <div>
              <h3 className="footer-nav-title">The loop</h3>
              {loopLinks.map(([label, href]) => (
                <a key={href} href={`/${href}`}>
                  {label}
                </a>
              ))}
            </div>
            <div>
              <h3 className="footer-nav-title">The set</h3>
              {sheetLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
            <div>
              <h3 className="footer-nav-title">Elsewhere</h3>
              <a href={site.repo} target="_blank" rel="noopener noreferrer">
                Source on GitHub
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight />
              </a>
              <a href={site.releases} target="_blank" rel="noopener noreferrer">
                Releases
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight />
              </a>
              <a href={site.guide} target="_blank" rel="noopener noreferrer">
                Guide
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight />
              </a>
              <a href={site.issues} target="_blank" rel="noopener noreferrer">
                Issues
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight />
              </a>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© {year} 8thFloorHQ</span>
          <span>
            aello {version} · MIT OR Apache-2.0
          </span>
          <span>Early release · new envs: permissions bypassed — use repos you trust.</span>
          <span>Room 01 / 8th floor</span>
        </div>
      </div>
    </footer>
  );
}
