import { Chapter, Section } from "./Chapter";
import { FrameImage } from "./FrameImage";
import { Reveal, RevealText } from "./Reveal";
import styles from "./Cuisine.module.css";

const SPREAD = [
  {
    numeral: "I",
    title: "Traditional Kerala Food",
    text: "The traditional flavours of Kerala — sadhya traditions, local grains, coconut and spice.",
  },
  {
    numeral: "II",
    title: "Vegetarian India",
    text: "Vegetarian culinary traditions from various Indian states, each with its own philosophy of the table.",
  },
  {
    numeral: "III",
    title: "Selected International Cuisines",
    text: "Selected international cuisines, offered alongside the Indian table.",
  },
] as const;

export function Cuisine() {
  return (
    <Section id="cuisine" tone="ivory" labelledBy="cuisine-title">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.copy}>
            <Chapter index="05" label="At the Table" />
            <RevealText
              as="h2"
              text="Experience the Flavours of India"
              className={styles.title}
            />
            <Reveal delay={0.15}>
              <p className={`lead ${styles.para}`}>
                Participants will experience traditional Kerala food,
                vegetarian culinary traditions from various Indian states and
                selected international cuisines — every meal part of the
                camp&rsquo;s education in living culture.
              </p>
            </Reveal>

            <ol className={styles.spread}>
              {SPREAD.map((item, i) => (
                <Reveal
                  key={item.title}
                  delay={0.1 + i * 0.12}
                  className={styles.spreadItem}
                  as="li"
                >
                  <span className={styles.spreadNumeral}>{item.numeral}</span>
                  <div>
                    <h3 className={styles.spreadTitle}>{item.title}</h3>
                    <p className={styles.spreadText}>{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <figure className={styles.figure}>
            <Reveal y={60} blur={false}>
              <div className={styles.archWrap}>
                <span className={styles.archOutline} aria-hidden="true" />
                <FrameImage
                  src="/images/indian-cuisine.png"
                  alt="A traditional Indian vegetarian meal served on a banana leaf — rice, curries and sides arranged with care"
                  sizes="(min-width: 1000px) 40vw, 92vw"
                  position="center 45%"
                  className={styles.image}
                />
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <figcaption className={styles.caption}>
                Served as the camp dines together — a single community at every
                meal.
              </figcaption>
            </Reveal>
          </figure>
        </div>
      </div>
    </Section>
  );
}
