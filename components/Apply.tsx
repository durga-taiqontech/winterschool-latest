"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Chapter, Section } from "./Chapter";
import { Reveal, RevealText } from "./Reveal";
import { CONTACT, EVENT } from "@/lib/site";
import styles from "./Apply.module.css";

const CAMPERS = [
  { label: "Tuition", value: "Free" },
  { label: "Boarding", value: "Free" },
  { label: "Lodging", value: "Free" },
] as const;

const APPLY_MAILTO = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
  "Application — 23rd Winter School on Indian Culture & Spirituality"
)}`;

export function Apply() {
  const reduce = useReducedMotion();

  return (
    <Section id="apply" tone="deep" labelledBy="apply-title" className={styles.apply}>
      <span className={styles.glow} aria-hidden="true" />
      <div className="container">
        <header className={styles.header}>
          <Chapter index="08" label="Registration & Fees" />
          <RevealText as="h2" text="Come, Be Part of the School" className={styles.title} />
          <Reveal delay={0.2}>
            <p className={styles.intro}>
              A ten-day education offered freely — in the spirit of India&rsquo;s
              gurukula tradition, where knowledge was never sold.
            </p>
          </Reveal>
        </header>

        <div className={styles.panels}>
          <Reveal className={`${styles.panel} ${styles.panelCampers}`}>
            <h3 className={styles.panelTitle}>For Eligible Campers</h3>
            <p className={styles.panelSub}>
              Campers within the age group of {EVENT.ageGroup}
            </p>
            <ul className={styles.freeList}>
              {CAMPERS.map((item) => (
                <li key={item.label} className={styles.freeItem}>
                  <span className={styles.freeLabel}>{item.label}</span>
                  <span className={styles.freeValue}>{item.value}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12} className={styles.panel}>
            <h3 className={styles.panelTitle}>For Observers</h3>
            <p className={styles.panelSub}>
              Observers above the stipulated age limit
            </p>
            <ul className={styles.feeList}>
              <li className={styles.feeRow}>
                <span>Registration fee</span>
                <strong className={styles.feeAmount}>₹2,000</strong>
              </li>
              <li className={styles.feeRow}>
                <span>Accommodation</span>
                <strong className={styles.feeFree}>Free</strong>
              </li>
              <li className={styles.feeNote}>
                Observers follow the camp&rsquo;s designated dining menu.
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.2} className={`${styles.panel} ${styles.panelTeachers}`}>
            <h3 className={styles.panelTitle}>For Group Teachers</h3>
            <p className={styles.panelSub}>
              Teachers accompanying student groups from institutions
            </p>
            <p className={styles.teacherText}>
              Group teachers accompanying students from institutions receive{" "}
              <strong className={styles.gold}>free accommodation and food</strong>.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className={styles.ctaWrap}>
          <motion.a
            href={APPLY_MAILTO}
            className={`btn btn-solid ${styles.cta}`}
            animate={
              reduce
                ? undefined
                : { boxShadow: [
                    "0 0 0 0 rgba(213, 163, 59, 0.45)",
                    "0 0 0 14px rgba(213, 163, 59, 0)",
                  ] }
            }
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
          >
            Apply Now
          </motion.a>
          <p className={styles.ctaNote}>
            Applications close on{" "}
            <strong className={styles.gold}>{EVENT.deadline}</strong> — write to
            the admissions team to receive the application form.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
