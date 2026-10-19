import { FILM } from "@/content/film";
import styles from "./CinematicText.module.css";

/**
 * CinematicText
 * ─────────────
 * Every line of copy in the hero, each wrapped in a <Cue>. A cue is inert
 * markup: it has a `data-cue` name, and the engine writes three custom
 * properties onto it every frame it is on screen:
 *
 *   --v  visibility 0 → 1   (drives opacity, blur, per-letter stagger)
 *   --d  direction  -1 entering (rises from below) / +1 leaving (lifts away)
 *   --t  progress through the cue's whole window (drives slow "breathing")
 *
 * Because everything is a pure function of scroll, scrolling back up plays
 * the typography in reverse — exactly like the footage.
 */
export default function CinematicText() {
  const { title, titlePrefix, credits } = FILM;
  const fullTitle = `${titlePrefix} ${title}`;

  return (
    <div className={styles.layer}>
      {/* PHASE 01 — DARKNESS */}
      <Cue name="intro" className={styles.intro}>
        <p className={styles.stagger} style={{ "--n": 2 }}>
          <span style={{ "--i": 0 }}>Every paradise</span>
          <span style={{ "--i": 1 }}>
            has a <em>price.</em>
          </span>
        </p>
      </Cue>

      {/* PHASE 02 — THE WORLD OPENS */}
      <Cue name="man" className={`${styles.chapter} ${styles.man}`}>
        <em>i.</em>
        <span>One man.</span>
      </Cue>
      <Cue name="world" className={`${styles.chapter} ${styles.world}`}>
        <em>ii.</em>
        <span>One world.</span>
      </Cue>
      <Cue name="desire" className={`${styles.chapter} ${styles.desire}`}>
        <em>iii.</em>
        <span>One desire.</span>
      </Cue>
      <Cue name="face" className={`${styles.chapter} ${styles.face}`}>
        <span>Power has a face.</span>
      </Cue>

      {/* PHASE 03 — THE TITLE */}
      <Cue name="title" className={styles.titleCue}>
        <h1 className={styles.title} aria-label={fullTitle}>
          <Logotype prefix={titlePrefix} word={title} />
        </h1>
      </Cue>

      {/* PHASE 04 — CINEMATIC INFORMATION */}
      <Cue name="tagline" className={styles.tagline}>
        <p className={styles.stagger} style={{ "--n": 3 }}>
          <span style={{ "--i": 0 }}>A story of desire,</span>
          <span style={{ "--i": 1 }}>power and the price</span>
          <span style={{ "--i": 2 }}>of becoming untouchable.</span>
        </p>
      </Cue>
      <Cue name="credits" className={styles.credits}>
        <dl className={styles.stagger} style={{ "--n": 3 }}>
          <div style={{ "--i": 0 }}>
            {credits.director ? (
              <>
                <dt>A film by</dt>
                <dd>{credits.director}</dd>
              </>
            ) : (
              <>
                <dt>Presented by</dt>
                <dd>{credits.presenter}</dd>
              </>
            )}
          </div>
          <div style={{ "--i": 1 }} className={styles.status}>
            <dt className="sr-only">Release</dt>
            <dd>{credits.status}</dd>
          </div>
          <div style={{ "--i": 2 }}>
            <dt>Starring</dt>
            <dd>{credits.cast}</dd>
          </div>
        </dl>
      </Cue>

      <Cue name="enter" className={styles.enter}>
        <p className={styles.stagger} style={{ "--n": 2 }}>
          <span style={{ "--i": 0 }}>Not everyone</span>
          <span style={{ "--i": 1 }}>gets to enter.</span>
        </p>
      </Cue>

      {/* PHASE 05 — THE FIRE. Text lives in the letterbox, like a subtitle. */}
      <Cue name="dream" className={styles.dream}>
        <p>This is not a dream.</p>
      </Cue>

      {/* END CARD */}
      <Cue name="end" className={styles.end}>
        <div className={styles.endBlock}>
          <p className={styles.endStatus}>{credits.status}</p>
          <p className={styles.endTitle} aria-hidden="true">
            <Logotype prefix={titlePrefix} word={title} />
          </p>
        </div>
      </Cue>
    </div>
  );
}

function Cue({ name, className, children }) {
  return (
    <div data-cue={name} className={`${styles.cue} ${className}`} style={{ visibility: "hidden" }}>
      {children}
    </div>
  );
}

/**
 * The key-art logotype: heavy condensed caps under a worn-print mask, with
 * the small crimson "THE" riding on top — as on the official poster.
 */
function Logotype({ prefix, word }) {
  return (
    <span className={styles.logo}>
      <span className={styles.the} aria-hidden="true">
        {prefix}
      </span>
      <span className={styles.word}>
        <Letters word={word} />
      </span>
    </span>
  );
}

function Letters({ word }) {
  const n = word.length;
  return word.split("").map((ch, i) => (
    <span key={i} className={styles.letter} style={{ "--i": i, "--c": i - (n - 1) / 2 }} aria-hidden="true">
      {ch}
    </span>
  ));
}
