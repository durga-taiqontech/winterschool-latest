import { Chapter, Section } from "./Chapter";
import { Reveal, RevealText } from "./Reveal";
import { CONTACT, MAP_URL } from "@/lib/site";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <Section id="contact" tone="brown" labelledBy="contact-title">
      <div className="container">
        <header className={styles.header}>
          <Chapter index="09" label="Contact" tone="light" />
          <RevealText as="h2" text="We Are Here to Help" className={styles.title} />
        </header>

        <div className={styles.grid}>
          <Reveal className={styles.card}>
            <h3 className={styles.cardTitle}>Admission & Accommodation</h3>
            <p className={styles.cardSub}>For applications and stay enquiries</p>
            <ul className={styles.links}>
              {CONTACT.admission.map((phone) => (
                <li key={phone.tel}>
                  <a className={styles.link} href={phone.tel}>
                    <PhoneGlyph />
                    {phone.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className={styles.card}>
            <h3 className={styles.cardTitle}>Academics</h3>
            <p className={styles.cardSub}>Questions about the programme</p>
            <ul className={styles.links}>
              {CONTACT.academics.map((phone) => (
                <li key={phone.tel}>
                  <a className={styles.link} href={phone.tel}>
                    <PhoneGlyph />
                    {phone.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className={styles.card}>
            <h3 className={styles.cardTitle}>Email</h3>
            <p className={styles.cardSub}>Write to the Winter School</p>
            <ul className={styles.links}>
              <li>
                <a className={styles.link} href={`mailto:${CONTACT.email}`}>
                  <MailGlyph />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.3} className={styles.card}>
            <h3 className={styles.cardTitle}>Venue</h3>
            <p className={styles.cardSub}>Find your way to Madhuvanam</p>
            <address className={styles.address}>
              {CONTACT.venueLines.map((line) => (
                <span key={line} className={styles.addressLine}>
                  {line}
                </span>
              ))}
            </address>
            <a
              className={`${styles.mapLink}`}
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapGlyph />
              Open in Google Maps
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function PhoneGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 3h3l2 4.5-2 1.5a10 10 0 0 0 4 4l1.5-2L17 13v3a1.5 1.5 0 0 1-1.7 1.5C8 16.7 3.3 12 2.5 4.7A1.5 1.5 0 0 1 4 3z" />
    </svg>
  );
}

function MailGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="4.5" width="15" height="11" rx="1" />
      <path d="M3 5.5l7 5.5 7-5.5" />
    </svg>
  );
}

function MapGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 18s6-5.2 6-9.5A6 6 0 0 0 4 8.5C4 12.8 10 18 10 18z" />
      <circle cx="10" cy="8.5" r="2.2" />
    </svg>
  );
}
