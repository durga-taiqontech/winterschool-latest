"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  blur?: boolean;
  className?: string;
  once?: boolean;
  /** rendered element tag — use "li" inside lists for valid semantics */
  as?: "div" | "li";
};

/** Scroll-triggered reveal — fade, rise and soft blur. */
export function Reveal({
  children,
  delay = 0,
  y = 34,
  blur = true,
  className,
  once = true,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const Tag = as === "li" ? motion.li : motion.div;

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: blur ? "blur(8px)" : "none" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

type RevealTextProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** rendered element tag */
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

/** Word-by-word staggered heading reveal. */
export function RevealText({
  text,
  className,
  delay = 0,
  stagger = 0.09,
  as: Tag = "h2",
}: RevealTextProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) return <Tag className={className}>{text}</Tag>;

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true" style={{ display: "inline-block" }}>
          <motion.span
            style={{ display: "inline-block", willChange: "transform, opacity" }}
            initial={{ opacity: 0, y: "0.55em" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
              duration: 0.85,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
