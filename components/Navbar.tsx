"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { APPLY_HREF, EVENT, NAV_LINKS } from "@/lib/site";
import { useEffect, useState } from "react";
import styles from "./navbar.module.css";

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 48));

  /* lock body scroll while the mobile panel is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* close on Escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* Unlock synchronously so the browser's default anchor scroll isn't
     interrupted by the effect-driven overflow change. */
  const closeMenu = () => {
    document.body.style.overflow = "";
    setOpen(false);
  };


  return (
    <>
      <motion.header
        className={`${styles.nav} ${solid ? styles.solid : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={`container ${styles.bar}`}>
          <a href="#top" className={styles.brand} aria-label="23rd Winter School — home">
            <svg viewBox="0 0 40 40" width="38" height="38" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="38" height="38" rx="19" stroke="currentColor" strokeWidth="1" opacity="0.55" />
              <path
                d="M20 10c1.6 2 1.6 7.4 0 9.4-1.6-2-1.6-7.4 0-9.4z
                   M12.5 12c3.6.8 6 4.4 5.2 9.4-4.4-1.2-6.4-5.4-5.2-9.4z
                   M27.5 12c-3.6.8-6 4.4-5.2 9.4 4.4-1.2 6.4-5.4 5.2-9.4z"
                stroke="currentColor"
                strokeWidth="1.1"
              />
              <path d="M13 24.5h14" stroke="currentColor" strokeWidth="1" />
              <path d="M15.5 28c2.7 1.6 5.3 2.4 4.5 4-1.5-1.6-3-2.4-4.5-4z" fill="currentColor" opacity="0.85" />
            </svg>
            <span className={styles.brandText}>
              <span className={styles.brandTitle}>Winter School</span>
              <span className={styles.brandSub}>Madhuvanam · Trivandrum</span>
            </span>
          </a>

          <nav className={styles.links} aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={styles.link}>
                {l.label}
              </a>
            ))}
            <a href={APPLY_HREF} className={`btn btn-solid btn-sm ${styles.apply}`}>
              Apply Now
            </a>
          </nav>

          <button
            className={`${styles.burger} ${open ? styles.burgerOpen : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.sheet}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <nav className={`container ${styles.sheetNav}`} aria-label="Mobile">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  className={styles.sheetLink}
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className={styles.sheetIndex}>0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href={APPLY_HREF}
                className={`btn btn-solid ${styles.sheetCta}`}
                onClick={closeMenu}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                Apply Now
              </motion.a>
              <p className={styles.sheetMeta}>
                {EVENT.dates} · {EVENT.venueShort}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
