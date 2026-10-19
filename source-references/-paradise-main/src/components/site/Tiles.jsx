import { SITE } from "@/content/site";
import { MOTION } from "@/lib/motion";
import { Reveal } from "./Reveal";
import s from "./Concept.module.css";

/** Four black-and-white tiles — Characters, World, Music, Gallery. They rise
 *  one after another; hover scales the picture ~2% and nudges the arrow. */
export default function Tiles() {
  return (
    <section className={s.tiles} aria-label="Explore">
      {SITE.tiles.map((t, i) => (
        <Reveal key={t.id} as="a" id={t.id} data-section="" href={t.href} kind="card" delay={i * MOTION.stagger} className={s.tile}>
          <span className={`${s.frame} ${s.mono}`}>
            <img src={t.image.src} width={t.image.w} height={t.image.h} alt="" loading="lazy" decoding="async" style={{ objectPosition: t.pos }} />
          </span>
          <span className={s.tileLabel}>{t.label}</span>
          <span className={s.tileAction}>
            <span className={s.arrow} aria-hidden="true" />
            {t.action}
          </span>
        </Reveal>
      ))}
    </section>
  );
}
