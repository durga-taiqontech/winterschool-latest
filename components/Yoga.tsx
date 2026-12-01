"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Chapter } from "./Chapter";
import { FrameImage } from "./FrameImage";
import { Parallax } from "./Parallax";
import { Reveal, RevealText } from "./Reveal";
import styles from "./Yoga.module.css";

export function Yoga() {
  const reduce = useReducedMotion();

  return (
    <section id="yoga" className={styles.yoga} aria-labelledby="yoga-title">
      <motion.figure
        className={styles.figure}
        initial={reduce ? undefined : { clipPath: "inset(14% 9% 14% 9%)", opacity: 0.4 }}
        whileInView={
          reduce ? undefined : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
        }
        viewport={{ once: true, margin: "-18% 0px" }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Parallax range={54} className={styles.parallax}>
          <FrameImage
            src="/images/yoga-sunrise.png"
            alt="Campers practising yoga at sunrise on the Madhuvanam grounds, mist rising over the trees"
            sizes="100vw"
            position="center 38%"
          />
        </Parallax>
        <div className={styles.shade} aria-hidden="true" />
      </motion.figure>

      <div className={`container ${styles.content}`}>
        <Reveal>
          <Chapter index="04" label="Morning Practice" />
        </Reveal>
        <RevealText
          as="h2"
          text="Begin Every Day with Balance"
          className={styles.title}
        />
        <Reveal delay={0.2}>
          <p className={styles.body}>
            Each day&rsquo;s schedule begins with morning yoga practice.
          </p>
        </Reveal>
        <Reveal delay={0.35}>
          <p className={styles.bodySmall}>
            Body and mind gathered together before the day&rsquo;s dialogues
            begin.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
