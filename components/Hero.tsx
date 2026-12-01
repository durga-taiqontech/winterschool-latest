"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FrameImage } from "./FrameImage";
import { APPLY_HREF, EVENT } from "@/lib/site";
import styles from "./hero.module.css";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const entrance = (delay: number) => ({
    initial: { opacity: 0, y: 36, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" ref={ref} className={styles.hero} aria-label="Introduction">
      <motion.div className={styles.imageLayer} style={reduce ? undefined : { y: imageY }}>
        <motion.div
          className={styles.imageScale}
          initial={reduce ? undefined : { scale: 1.12 }}
          animate={reduce ? undefined : { scale: 1 }}
          transition={{ duration: 3.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <FrameImage
            src="/images/hero-temple.png"
            alt="Kerala temple at dusk — sloping copper roofs against a deep green evening sky"
            priority
            sizes="100vw"
          />
        </motion.div>
        <div className={styles.overlay} aria-hidden="true" />
      </motion.div>

      <motion.div
        className={`container ${styles.content}`}
        style={reduce ? undefined : { y: contentY, opacity: fade }}
      >
        <motion.p className={`kicker ${styles.label}`} {...entrance(0.25)}>
          {EVENT.label}
        </motion.p>

        <motion.h1 className={styles.title} {...entrance(0.4)}>
          Indian Culture
          <span className={styles.titleAmp}> &amp; </span>
          Spirituality
        </motion.h1>

        <motion.p className={styles.subtitle} {...entrance(0.6)}>
          An immersive journey into India&rsquo;s intellectual, cultural and
          spiritual heritage.
        </motion.p>

        <motion.div className={styles.meta} {...entrance(0.75)}>
          <p className={styles.date}>{EVENT.dates}</p>
          <span className={styles.metaDot} aria-hidden="true" />
          <p className={styles.place}>{EVENT.venueShort}</p>
        </motion.div>

        <motion.div className={styles.actions} {...entrance(0.9)}>
          <a href="#journey" className="btn btn-solid">
            Explore the Experience
          </a>
          <a href={APPLY_HREF} className="btn btn-outline">
            Apply Now
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#journey"
        className={styles.scroll}
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className={styles.scrollText}>Scroll</span>
        <span className={styles.scrollLine} aria-hidden="true">
          <motion.span
            className={styles.scrollDot}
            animate={reduce ? undefined : { y: [0, 34, 34], opacity: [1, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
