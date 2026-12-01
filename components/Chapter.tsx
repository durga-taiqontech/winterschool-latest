import type { ReactNode } from "react";

/**
 * Chapter marker — an editorial running head used across sections:
 * "01 · The Journey" with a gold hairline.
 */
export function Chapter({
  index,
  label,
  tone = "dark",
  className,
}: {
  index: string;
  label: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={`chapter ${tone === "light" ? "chapter-light" : ""} ${className ?? ""}`}
    >
      <span className="chapter-index">{index}</span>
      <span className="chapter-rule" aria-hidden="true" />
      <span className="chapter-label">{label}</span>
    </p>
  );
}

/** Decorative ornament — lotus flourish used as a section divider. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      className={`ornament ${className ?? ""}`}
      viewBox="0 0 120 18"
      width="120"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <line x1="0" y1="9" x2="44" y2="9" stroke="currentColor" strokeWidth="0.75" />
      <line x1="76" y1="9" x2="120" y2="9" stroke="currentColor" strokeWidth="0.75" />
      <path
        d="M60 3c1.8 2.2 1.8 9.8 0 12-1.8-2.2-1.8-9.8 0-12z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M52 5.5c3 .8 5.2 5.7 4 10.5-4-1-5.8-6.3-4-10.5z
           M68 5.5c-3 .8-5.2 5.7-4 10.5 4-1 5.8-6.3 4-10.5z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="60" cy="9" r="1.4" fill="currentColor" />
    </svg>
  );
}

/** Section shell providing rhythm + tone. */
export function Section({
  id,
  tone = "deep",
  children,
  className,
  labelledBy,
}: {
  id: string;
  tone?: "deep" | "ivory" | "panel" | "brown";
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`section section-${tone} ${className ?? ""}`}
    >
      {children}
    </section>
  );
}
