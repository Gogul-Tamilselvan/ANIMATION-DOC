import { SITE } from "@/content/site";
import Billboard from "./Billboard";
import Crowd from "./Crowd";
import { Reveal } from "./Reveal";
import styles from "./CubeHero.module.css";

/**
 * The billboard section — continues straight on from the film's chapters.
 * Left: NANI · IN over the PARADISE logotype (a figure standing in it, red
 * paint at its foot), the director credit and three lines of copy. Right:
 * the LED billboard, with the crowd's silhouettes and raised hands in front.
 *
 * Its entrance is staggered (timings from MOTION.hero) and starts when the
 * section scrolls into view — it's a Reveal of kind "scene", and every
 * animation is held (paused) until then.
 */
export default function CubeHero() {
  const { hero, title, billboard } = SITE;
  return (
    <Reveal as="section" kind="scene" id="billboard" className={styles.hero} aria-label="The Paradise">
      <div className={styles.haze} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={`${styles.star} ${styles.inMeta}`}>
            {hero.star}
            <small>in</small>
          </p>

          <h2 className={styles.title} aria-label={`${title.prefix} ${title.word}`}>
            <span className={styles.word}>{title.word}</span>
            <img className={styles.figure} src={hero.silhouette} alt="" width="549" height="1280" loading="lazy" decoding="async" />
          </h2>

          <p className={`${styles.director} ${styles.inMeta}`}>
            {hero.director.split(" ").map((w, i, a) => (
              <span key={i} className={i === 0 || i === a.length - 1 ? styles.small : undefined}>
                {w}
              </span>
            ))}
          </p>

          <p className={`${styles.lines} ${styles.inCta}`}>
            {hero.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
        </div>

        <div className={styles.visual}>
          <Billboard sets={billboard} className={styles.cube} />
        </div>
      </div>

      <Crowd className={styles.crowd} />
    </Reveal>
  );
}
