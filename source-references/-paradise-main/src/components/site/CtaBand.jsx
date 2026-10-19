import { SITE } from "@/content/site";
import { ImageReveal, Reveal } from "./Reveal";
import s from "./Concept.module.css";

const ICONS = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12a31 31 0 0 0 .4 3.8 3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8ZM10 15.2V8.8l5.3 3.2L10 15.2Z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4-5.6 6.4H2.2l7.3-8.3L1.8 3h6.4l4.4 5.9L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
    </svg>
  ),
};

/** "Paradise belongs to the brave" — red-washed crowd, brush line, sign-up. */
export default function CtaBand() {
  const { cta } = SITE;
  return (
    <section id="updates" data-section className={s.cta}>
      <ImageReveal image={cta.image} className={`${s.frame} ${s.ctaImage}`} />
      <Reveal as="p" kind="headline" delay={0.15} className={`${s.script} ${s.ctaScript}`} aria-label={cta.script.join(" ")}>
        {cta.script.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </Reveal>
      <div className={s.ctaSide}>
        <Reveal kind="copy" delay={0.3}>
          <a href={cta.button.href} className={s.outline}>
            {cta.button.label}
            <span className={s.arrow} aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal as="nav" kind="meta" delay={0.45} className={s.social} aria-label="Social">
          {cta.social.map((l) => (
            <a key={l.label} href={l.href} aria-label={l.label}>
              {ICONS[l.icon]}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
