"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Chapter, Section } from "./Chapter";
import { Reveal, RevealText } from "./Reveal";
import styles from "./Experience.module.css";

const ACTS = [
  {
    word: "Learn",
    index: "01",
    ghost: true,
    text: "No passive lectures. Every session unfolds as an interactive dialogue between scholars and campers — knowledge transmitted the way India has always taught it: through conversation, recitation and shared inquiry.",
    motif: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 18c10-6 38-6 48 0v30c-10 6-38 6-48 0V18z" />
        <path d="M32 18v32" />
        <path d="M14 26c8-3 14-3 16 0M34 26c8-3 14-3 16 0M14 34c8-3 14-3 16 0M34 34c8-3 14-3 16 0" />
      </svg>
    ),
  },
  {
    word: "Question",
    index: "02",
    ghost: false,
    text: "Open debates and question-and-answer forums are at the heart of the camp. Distinguished scholars from various fields welcome challenge — every assumption may be examined, every claim tested.",
    motif: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 24a10 10 0 1 1 14 9c-3 1.6-4 3.4-4 6" />
        <circle cx="32" cy="46" r="1.6" fill="currentColor" stroke="none" />
        <path d="M8 56c8-4 18-6 24-6s16 2 24 6" />
        <circle cx="10" cy="12" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="54" cy="8" r="1.6" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    word: "Discover",
    index: "03",
    ghost: true,
    text: "Truth is not handed down — it is found. Over ten days of dialogue, reflection, yoga and community life, campers arrive at their own understanding of India's intellectual and spiritual heritage.",
    motif: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M32 8c4 6 4 20 0 26-4-6-4-20 0-26z" />
        <path d="M14 16c10 1.6 15 10 12 24-9-3.2-14-12-12-24z" />
        <path d="M50 16c-10 1.6-15 10-12 24 9-3.2 14-12 12-24z" />
        <path d="M8 52c6 4 42 4 48 0" />
        <path d="M24 52c3-4 13-4 16 0" />
      </svg>
    ),
  },
] as const;

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <Section id="experience" tone="brown" labelledBy="experience-title">
      <div className="container">
        <header className={styles.header}>
          <Chapter index="03" label="The Method" tone="light" />
          <RevealText
            as="h2"
            text="Learn. Question. Discover."
            className={styles.title}
          />
          <Reveal delay={0.25}>
            <p className={styles.intro}>
              The Winter School replaces the classroom lecture with something
              older and more alive — the dialogue.
            </p>
          </Reveal>
        </header>

        <ol className={styles.acts}>
          {ACTS.map((act, i) => (
            <li key={act.word} className={styles.act}>
              <div className={styles.actRow}>
                <div className={styles.wordWrap}>
                  {!reduce && act.ghost && (
                    <span className={styles.ghost} aria-hidden="true">
                      {act.word}
                    </span>
                  )}
                  <Reveal delay={0.05}>
                    <h3 className={styles.word}>
                      <span className={styles.actIndex}>{act.index}</span>
                      {act.word}
                    </h3>
                  </Reveal>
                </div>

                <Reveal delay={0.15} className={styles.actBody}>
                  <span className={styles.motif}>{act.motif}</span>
                  <p className={styles.actText}>{act.text}</p>
                </Reveal>
              </div>

              {i < ACTS.length - 1 && (
                <motion.div
                  className={styles.divider}
                  initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
