import { Chapter, Section } from "./Chapter";
import { FrameImage } from "./FrameImage";
import { Parallax } from "./Parallax";
import { Reveal, RevealText } from "./Reveal";
import styles from "./Heritage.module.css";

const THEMES = [
  { title: "Classical Dance", note: "Bharatanatyam, Mohiniyattam, Kathakali" },
  { title: "Classical Music", note: "Vocal and instrumental traditions" },
  { title: "Traditional Arts", note: "Folk and ritual performance arts" },
  { title: "Cultural Heritage", note: "Craft, storytelling and living memory" },
] as const;

export function Heritage() {
  return (
    <Section id="heritage" tone="deep" labelledBy="heritage-title">
      <div className="container">
        <header className={styles.head}>
          <Chapter index="06" label="Living Heritage" />
          <RevealText
            as="h2"
            text="Celebrate India's Living Heritage"
            className={styles.title}
          />
          <Reveal delay={0.15}>
            <p className={`lead ${styles.para}`}>
              Each day concludes with cultural performances by campers and
              visiting guest artists — the evenings belong to India&rsquo;s
              classical dance, music, traditional arts and cultural heritage.
            </p>
          </Reveal>
        </header>

        <Reveal y={60} blur={false}>
          <figure className={styles.figure}>
            <Parallax range={22} className={styles.parallax}>
              <FrameImage
                src="/images/temple-sculpture.png"
                alt="Intricately carved stone sculpture on a South Indian temple wall — dancers and deities in relief"
                sizes="100vw"
                position="center 35%"
              />
            </Parallax>
            <span className={styles.scrim} aria-hidden="true" />
            <figcaption className={styles.caption}>
              Stone keeps what memory forgets — sculpture, rhythm and myth
              carved together.
            </figcaption>
          </figure>
        </Reveal>

        <ol className={styles.themes}>
          {THEMES.map((theme, i) => (
            <Reveal
              key={theme.title}
              delay={0.08 + i * 0.08}
              className={styles.themeItem}
              as="li"
            >
              <span className={styles.themeIndex}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.themeTitle}>{theme.title}</h3>
              <p className={styles.themeNote}>{theme.note}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
