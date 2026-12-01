import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Knowledge } from "@/components/Knowledge";
import { Experience } from "@/components/Experience";
import { Yoga } from "@/components/Yoga";
import { Cuisine } from "@/components/Cuisine";
import { Heritage } from "@/components/Heritage";
import { Details } from "@/components/Details";
import { Apply } from "@/components/Apply";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Journey />
        <Knowledge />
        <Experience />
        <Yoga />
        <Cuisine />
        <Heritage />
        <Details />
        <Apply />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
