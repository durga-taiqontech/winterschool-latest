import { Ornament } from "./Chapter";
import { CONTACT, EVENT, MAP_URL, NAV_LINKS } from "@/lib/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <Ornament />
        <p className={styles.name}>{EVENT.name}</p>
        <p className={styles.meta}>
          {EVENT.dates} · {CONTACT.venueLines.join(" ")}
        </p>

        <nav className={styles.nav} aria-label="Footer">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={styles.navLink}>
              {l.label}
            </a>
          ))}
        </nav>

        <hr className="hairline" />

        <div className={styles.base}>
          <p className={styles.copyright}>
            © 2026 Madhuvanam · Organised at Madhuvanam, Puliyarakonam,
            Trivandrum
          </p>
          <a
            className={styles.map}
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on Map
          </a>
        </div>
      </div>
    </footer>
  );
}
