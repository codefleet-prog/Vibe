import { APP_STORE_URL, GOOGLE_PLAY_URL, TICKET_SOURCES } from "../site";
import { Wordmark } from "./Wordmark";

// Plain <a> links, like the header: see the note in Nav.tsx.
const COLUMNS = [
  {
    title: "The app",
    links: [
      { href: "/#map", go: "map", label: "The map" },
      { href: "/#lineup", go: "lineup", label: "Lineups and set times" },
      { href: "/#wallet", go: "wallet", label: "Ticket wallet" },
      { href: "/#ratings", go: "ratings", label: "Ratings" },
    ],
  },
  {
    title: "The scene",
    links: [
      { href: "/#artists", go: "artists", label: "Claim your artist page" },
      { href: "/#organisers", go: "organisers", label: "Request your organisation" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/support/", label: "Support" },
      { href: "/terms/", label: "Terms of Service" },
      { href: "/privacy/", label: "Privacy Policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <a href="/" data-go="top" aria-label="VIBE home" className="inline-flex">
          <Wordmark className="footer-logo" />
        </a>
        <p>Budapest&apos;s electronic nightlife on one map.</p>
        <div className="footer-stores">
          <a href={APP_STORE_URL} target="_blank" rel="noopener">
            Get it on the App Store
          </a>
          <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener">
            Get it on Google Play
          </a>
        </div>
      </div>

      {COLUMNS.map((column) => (
        <div key={column.title}>
          <h2>{column.title}</h2>
          <ul>
            {column.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} data-go={"go" in link ? link.go : undefined}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="footer-base">
        <span>© {new Date().getFullYear()} VIBE. Made in Budapest.</span>
        <span>
          {TICKET_SOURCES.join(", ").replace(/, ([^,]*)$/, " and $1")} are trademarks of their respective owners.
          App Store is a service mark of Apple Inc.
        </span>
      </div>
    </footer>
  );
}
