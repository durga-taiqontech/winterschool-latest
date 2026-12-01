import { Chapter, Section } from "./Chapter";
import { FrameImage } from "./FrameImage";
import { Parallax } from "./Parallax";
import { Reveal, RevealText } from "./Reveal";
import { EVENT } from "@/lib/site";
import styles from "./Journey.module.css";

export function Journey() {
  return (
    <Section id="journey" tone="ivory" labelledBy="journey-title">
      <div className="container">
        <div className={styles.grid}>
          <figure className={styles.figure}>
            <Reveal y={60} blur={false} className={styles.figureInner}>
              <Parallax range={26} className={styles.parallax}>
                <FrameImage
                  src="/images/palm-manuscript.png"
                  alt="Ancient palm-leaf manuscripts — tightly bound volumes of Indian knowledge traditions"
                  sizes="(min-width: 1000px) 46vw, 92vw"
                  position="center 40%"
                  className={styles.image}
                />
              </Parallax>
            </Reveal>
            <Reveal delay={0.2} className={styles.caption}>
              <figcaption>
                Palm-leaf manuscripts — India&rsquo;s knowledge kept alive for
                centuries in verse and commentary.
              </figcaption>
            </Reveal>
          </figure>

          <div className={styles.copy}>
            <Chapter index="01" label="The Journey" />
            <RevealText
              as="h2"
              text="A Journey Beyond the Classroom"
              className={styles.title}
            />
            <Reveal delay={0.15}>
              <p className={`lead ${styles.para}`}>
                Moving away from the traditional classroom lecture format, this
                year&rsquo;s Winter School follows an interactive dialogue
                format led by Camp Director{" "}
                <strong className={styles.director}>{EVENT.director}</strong>.
              </p>
              <p className={`lead ${styles.para}`}>
                Distinguished scholars from various fields will participate in
                discussions, debates and question-and-answer sessions —
                inviting every camper to think, question and discover for
                themselves.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className={styles.signature}>
                <span className={styles.signatureRole}>Camp Director</span>
                <span className={styles.signatureName}>{EVENT.director}</span>
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal y={50} delay={0.1} className={styles.quoteWrap}>
          <blockquote className={styles.quote}>
            <span className={styles.quoteMark} aria-hidden="true">
              &ldquo;
            </span>
            <p className={styles.quoteText}>
              An unbiased quest for truth.
            </p>
            <footer className={styles.quoteFooter}>
              The spirit of the Winter School
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </Section>
  );
}
