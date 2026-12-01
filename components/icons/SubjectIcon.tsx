import type { SVGProps } from "react";

/**
 * Custom hand-drawn line icons for the twelve knowledge traditions.
 * One shared stroke grammar: 1.5px, round caps, 48×48 canvas.
 */
const ICONS: Record<string, React.ReactNode> = {
  /* darśana — the eye of vision */
  philosophy: (
    <>
      <path d="M6 24c6.5-9.5 14-14 18-14s11.5 4.5 18 14c-6.5 9.5-14 14-18 14s-11.5-4.5-18-14z" />
      <circle cx="24" cy="24" r="6.5" />
      <circle cx="24" cy="24" r="1.6" />
    </>
  ),
  /* veena */
  music: (
    <>
      <path d="M12 36c-4 0-7-3.5-7-7.5S8 21 11.5 21c3 0 5.5 2 6.5 4.5l21-14" />
      <ellipse cx="11" cy="28.5" rx="4.5" ry="6" transform="rotate(-15 11 28.5)" />
      <path d="M18 25.5l21-14M33 8l4.5 3" />
      <circle cx="40.5" cy="10.5" r="2.4" />
      <path d="M14 25.5l8.5 2.5M17.5 22l8.5 2.5" />
    </>
  ),
  /* ghungroo — dance bells */
  dance: (
    <>
      <path d="M14 10c4 5 4 9 0 12" />
      <path d="M34 10c-4 5-4 9 0 12" />
      <path d="M14 22h20" />
      <path d="M17 22v6M24 22v6M31 22v6" />
      <path d="M15.5 28h3a1.5 1.5 0 0 1 1.5 1.5v4a3 3 0 0 1-6 0v-4a1.5 1.5 0 0 1 1.5-1.5z" />
      <path d="M22.5 28h3a1.5 1.5 0 0 1 1.5 1.5v4a3 3 0 0 1-6 0v-4a1.5 1.5 0 0 1 1.5-1.5z" />
      <path d="M29.5 28h3a1.5 1.5 0 0 1 1.5 1.5v4a3 3 0 0 1-6 0v-4a1.5 1.5 0 0 1 1.5-1.5z" />
    </>
  ),
  /* scales of dharma */
  law: (
    <>
      <path d="M24 8v30" />
      <path d="M12 14h24" />
      <path d="M24 8a2.5 2.5 0 1 0 0.01 0z" />
      <path d="M12 14l-5 10h10l-5-10z" />
      <path d="M36 14l-5 10h10l-5-10z" />
      <path d="M16 40h16" />
    </>
  ),
  /* intersecting triangles — yantra */
  mathematics: (
    <>
      <path d="M24 8l14 24H10l14-24z" />
      <path d="M24 40L10 16h28L24 40z" />
      <circle cx="24" cy="24" r="3.2" />
    </>
  ),
  /* moon and stars */
  astrology: (
    <>
      <path d="M30 8a16 16 0 1 0 10 26A17 17 0 0 1 30 8z" />
      <path d="M36 14l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2 1.2-3z" />
      <circle cx="41" cy="26" r="1.4" />
      <circle cx="33" cy="5" r="1.4" />
    </>
  ),
  /* the leaf of life */
  ayurveda: (
    <>
      <path d="M24 42C10 34 8 20 24 6c16 14 14 28 0 36z" />
      <path d="M24 10v30" />
      <path d="M24 18c-4 1.5-7 5-8.5 9M24 18c4 1.5 7 5 8.5 9M24 27c-3 1-5.5 3.5-7 6.5M24 27c3 1 5.5 3.5 7 6.5" />
    </>
  ),
  /* gopuram — stepped temple tower */
  architecture: (
    <>
      <path d="M6 40h36" />
      <path d="M13 40V24h22v16" />
      <path d="M17 24v-6h14v6" />
      <path d="M21 18v-5h6v5" />
      <path d="M24 13V6" />
      <path d="M20 40v-8h8v8" />
      <path d="M13 30h22M17 16h14" />
    </>
  ),
  /* padmāsana — the seated self */
  yoga: (
    <>
      <circle cx="24" cy="12" r="4" />
      <path d="M24 17v8" />
      <path d="M14 25c4 3 16 3 20 0" />
      <path d="M14 25c-3 2-4 6 0 7 4 1 10 2 10 2s6-1 10-2c4-1 3-5 0-7" />
      <path d="M10 36c5 3 23 3 28 0" />
      <path d="M24 25v8" />
    </>
  ),
  /* many paths, one flame */
  religions: (
    <>
      <path d="M24 26v-8" />
      <path d="M24 18c2.2 2 2.2 6 0 8-2.2-2-2.2-6 0-8z" />
      <path d="M17 40c0-6 2-10 7-13 5 3 7 7 7 13" />
      <path d="M9 40c1-7 5-11 10-13M39 40c-1-7-5-11-10-13" />
      <path d="M10 14c4 0 7 1 9 3M38 14c-4 0-7 1-9 3M14 6c4 1 6 3 7 6M34 6c-4 1-6 3-7 6" />
    </>
  ),
  /* the wheel of the Gita */
  gita: (
    <>
      <circle cx="24" cy="24" r="16" />
      <circle cx="24" cy="24" r="3" />
      <path d="M24 8v13M24 27v13M8 24h13M27 24h13M13 13l9 9M26 26l9 9M35 13l-9 9M22 26l-9 9" />
    </>
  ),
  /* the lamp of value */
  values: (
    <>
      <path d="M16 30h16c0 5-3.5 8-8 8s-8-3-8-8z" />
      <path d="M14 30h20" />
      <path d="M24 26c3-2.5 3-6.5 0-10-3 3.5-3 7.5 0 10z" />
      <path d="M18 38h12" />
      <path d="M24 12v4" />
    </>
  ),
};

export function SubjectIcon({
  name,
  ...props
}: { name: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="44"
      height="44"
      aria-hidden="true"
      {...props}
    >
      {ICONS[name] ?? ICONS.philosophy}
    </svg>
  );
}
