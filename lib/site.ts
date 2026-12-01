/** Site-wide constants — single source of truth. */

export const EVENT = {
  label: "The 23rd Winter School",
  name: "23rd Winter School on Indian Culture & Spirituality",
  shortName: "23rd Winter School",
  tagline: "Indian Culture & Spirituality",
  dates: "20 – 29 December 2026",
  datesCompact: "20–29 December 2026",
  venue: "Madhuvanam, Puliyarakonam, Trivandrum – 695573",
  venueShort: "Madhuvanam, Puliyarakonam, Trivandrum",
  ageGroup: "15 – 45 years",
  inauguration: "20 December 2026 at 6:00 PM",
  valedictory: "29 December 2026 at 3:00 PM",
  deadline: "15 December 2026",
  director: "Sri Krishnan Kartha",
} as const;

export const CONTACT = {
  admission: [
    { label: "9656491961", tel: "tel:+919656491961" },
    { label: "7012318970", tel: "tel:+917012318970" },
  ],
  academics: [{ label: "9944110614", tel: "tel:+919944110614" }],
  email: "winterschoolmvnm@gmail.com",
  venueLines: ["Madhuvanam, Puliyarakonam,", "Trivandrum – 695573"],
} as const;

/** Google Maps search — resolved from the published venue, not an invented place ID. */
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Madhuvanam, Puliyarakonam, Trivandrum, Kerala 695573");

export const NAV_LINKS = [
  { href: "#journey", label: "The Journey" },
  { href: "#knowledge", label: "Knowledge" },
  { href: "#experience", label: "Experience" },
  { href: "#heritage", label: "Heritage" },
  { href: "#details", label: "Details" },
  { href: "#contact", label: "Contact" },
] as const;

/**
 * Online application form. No public Google Form URL was supplied with the
 * brief, so applications route through the admissions team instead of an
 * invented link.
 */
export const APPLY_HREF = "#apply";
