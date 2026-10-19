import { SITE } from "@/content/site";
import { MOTION } from "@/lib/motion";
import { ImageReveal, Reveal } from "./Reveal";
import s from "./Concept.module.css";

/** The eye band: P A R A D I S E · in cinemas · "It's not over yet". */
export default function EyeBand() {
  const { band } = SITE;
  return (
    <section className={s.band} aria-label="Paradise — in cinemas">
      <div className={s.bandMain}>
        <ImageReveal image={band.image} className={`${s.frame} ${s.mono} ${s.bandEye}`} pos="30% 42%" />
        <Reveal as="p" kind="headline" delay={MOTION.stagger} className={s.bandWord} aria-label={band.word}>
          {band.word.split("").join(" ")}
        </Reveal>
        <Reveal as="p" kind="meta" delay={MOTION.stagger * 2} className={s.bandRelease}>
          {band.release[0]}
          <strong>{band.release[1]}</strong>
        </Reveal>
      </div>
      <div className={s.bandSide}>
        <Reveal as="p" kind="secondary" delay={MOTION.stagger * 2} className={`${s.script} ${s.bandScript}`} style={{ margin: 0 }}>
          {band.script.split(" ").map((w) => (
            <span key={w}>{w}</span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
