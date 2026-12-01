import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/* Production deployments should set NEXT_PUBLIC_SITE_URL to the real domain. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "23rd Winter School on Indian Culture & Spirituality";
const description =
  "An immersive ten-day journey into India's intellectual, cultural and spiritual heritage — 20 to 29 December 2026, Madhuvanam, Puliyarakonam, Trivandrum. Interactive dialogue with distinguished scholars, morning yoga, traditional cuisine and evening cultural performances.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${title} | Madhuvanam, Trivandrum`,
    template: `%s | ${title}`,
  },
  description,
  keywords: [
    "Winter School",
    "Indian Culture",
    "Spirituality",
    "Madhuvanam",
    "Trivandrum",
    "Indian Philosophy",
    "Bhagavad Gita",
    "Yoga",
    "Ayurveda",
    "Cultural Camp",
  ],
  openGraph: {
    title,
    description,
    siteName: title,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/hero-temple.png", width: 1672, height: 941 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#092D1F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${cormorant.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
