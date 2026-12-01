import { Chapter, Section } from "./Chapter";
import { Reveal, RevealText } from "./Reveal";
import { SubjectIcon } from "./icons/SubjectIcon";
import { SUBJECTS } from "@/lib/subjects";
import styles from "./Knowledge.module.css";

/** Column spans on a 12-col grid — deliberately uneven per row. */
const SPANS = [5, 3, 4, 3, 4, 5, 4, 5, 3, 5, 3, 4] as const;

export function Knowledge() {
  return (
    <Section id="knowledge" tone="panel" labelledBy="knowledge-title">
      <div className="container">
        <header className={styles.header}>
          <div>
            <Chapter index="02" label="The Canon" />
            <RevealText
              as="h2"
              text="Explore India's Knowledge Traditions"
              className={styles.title}
            />
          </div>
          <Reveal delay={0.2} className={styles.headerNote}>
            <p className={styles.note}>
              Twelve streams of Indian knowledge — studied not as closed
              syllabi, but as living traditions to be questioned and
              experienced.
            </p>
          </Reveal>
        </header>

        <ul className={styles.grid}>
          {SUBJECTS.map((subject, i) => (
            <li
              key={subject.title}
              className={styles.tile}
              style={{ "--span": SPANS[i] } as React.CSSProperties}
            >
              <Reveal
                y={40}
                delay={(i % 3) * 0.08}
                blur={false}
                className={styles.tileInner}
              >
                <article className={styles.card}>
                  <span className={styles.index} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.icon}>
                    <SubjectIcon name={subject.icon} />
                  </span>
                  <h3 className={styles.name}>{subject.title}</h3>
                  <p className={styles.blurb}>{subject.blurb}</p>
                  <span className={styles.rule} aria-hidden="true" />
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
