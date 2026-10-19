import { SITE } from "@/content/site";
import { MOTION } from "@/lib/motion";
import { ImageReveal, Reveal } from "./Reveal";
import s from "./Concept.module.css";

/**
 * Story row (spec §8): a still from the teaser is uncovered from the left; the
 * story title enters from the right ~120ms later; the copy rises ~180ms
 * after that; the portrait card slides in from the right.
 */
export default function StoryRow() {
  const { story } = SITE;
  const t = MOTION.stagger;
  return (
    <section id="story" data-section className={s.story}>
      <div id="trailer" className={s.teaser}>
        <ImageReveal image={story.teaser.image} kind="mask" className={`${s.frame} ${s.sepia} ${s.teaserFrame}`} pos="55% 45%" sizes="(max-width: 767px) 100vw, 45vw" />
        <Reveal as="p" kind="meta" delay={t * 3} className={s.caption}>
          {story.teaser.label}
        </Reveal>
      </div>

      <div className={s.storyText}>
        <Reveal as="p" kind="meta" delay={t} className={s.redLabel}>
          {story.label}
        </Reveal>
        <Reveal as="h2" kind="secondary" delay={t} className={s.storyTitle}>
          {story.title.map((l) => (
            <span key={l}>{l}</span>
          ))}
          <span className={s.accent}>{story.titleAccent}</span>
        </Reveal>
        <Reveal as="p" kind="copy" delay={t + 0.18} className={s.storyBody}>
          {story.body.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </Reveal>
        <Reveal kind="copy" delay={t + 0.3}>
          <a href={story.cta.href} className={s.outline}>
            {story.cta.label}
            <span className={s.arrow} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <div className={s.storyCard}>
        <Reveal kind="secondary" delay={t * 2}>
          <div className={`${s.frame} ${s.mono} ${s.card}`}>
            <img src={story.card.image.src} width={story.card.image.w} height={story.card.image.h} alt={story.card.image.alt} loading="lazy" decoding="async" style={{ objectPosition: "50% 25%" }} />
            <span className={`${s.script} ${s.cardScript}`} aria-hidden="true">
              {story.card.script.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </span>
          </div>
        </Reveal>
        <Reveal as="p" kind="meta" delay={t * 3} className={s.pager}>
          {story.card.pager}
        </Reveal>
      </div>
    </section>
  );
}
