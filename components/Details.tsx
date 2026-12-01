import { Chapter, Section } from "./Chapter";
import { Reveal, RevealText } from "./Reveal";
import { EVENT } from "@/lib/site";
import styles from "./Details.module.css";

const ROWS = [
  { label: "Event", value: EVENT.name },
  { label: "Dates", value: EVENT.dates },
  { label: "Venue", value: EVENT.venue },
  { label: "Age group", value: EVENT.ageGroup },
  { label: "Inauguration", value: EVENT.inauguration },
  { label: "Valedictory", value: EVENT.valedictory },
  { label: "Application deadline", value: EVENT.deadline },
] as const;

export function Details() {
  return (
    <Section id="details" tone="ivory" labelledBy="details-title">
      <div className={`container ${styles.grid}`}>
        <header className={styles.header}>
          <Chapter index="07" label="The Details" />
          <RevealText as="h2" text="Mark These Days" className={styles.title} />
          <Reveal delay={0.2}>
            <p className={styles.note}>
              Ten days of dialogue, practice and celebration in the quiet
              green of Madhuvanam.
            </p>
          </Reveal>
          <Reveal delay={0.3} className={styles.dateMark}>
            <span className={styles.dateNumber}>20 – 29</span>
            <span className={styles.dateMonth}>December 2026</span>
          </Reveal>
        </header>

        <dl className={styles.ledger}>
          {ROWS.map((row, i) => (
            <Reveal
              key={row.label}
              delay={0.08 + i * 0.07}
              className={styles.row}
            >
              <dt className={styles.rowLabel}>{row.label}</dt>
              <dd className={styles.rowValue}>{row.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
