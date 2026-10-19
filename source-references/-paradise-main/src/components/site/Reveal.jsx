"use client";

import { useEffect, useRef } from "react";
import { MOTION } from "@/lib/motion";

/**
 * SectionReveal / ImageReveal — one component, one IntersectionObserver per
 * element, fired once when the element's top reaches ~80% of the viewport.
 * The motion itself lives in styles/site.css, keyed by `kind`:
 *
 *   headline  LEFT → RIGHT        copy   BOTTOM → TOP
 *   secondary RIGHT → LEFT        card   BOTTOM → TOP
 *   image     FADE + SCALE        meta   FADE
 *   mask      uncovered from the left
 */
export function Reveal({ as: Tag = "div", kind = "copy", delay = 0, className, style, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.in = "";
          io.disconnect();
        }
      },
      { rootMargin: MOTION.revealMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-reveal={kind} className={className} style={{ "--delay": `${delay}s`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/** A lazily-loaded, fixed-ratio picture inside a reveal (no layout shift). */
export function ImageReveal({ image, kind = "image", delay = 0, className, imgClassName, pos = "50% 50%", sizes = "100vw", eager = false }) {
  return (
    <Reveal kind={kind} delay={delay} className={className}>
      <img
        className={imgClassName}
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.srcSet ? sizes : undefined}
        width={image.w}
        height={image.h}
        alt={image.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={{ objectPosition: pos }}
      />
    </Reveal>
  );
}
