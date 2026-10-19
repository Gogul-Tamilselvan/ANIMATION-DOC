/**
 * MOTION — every duration, delay, distance and ease on the microsite.
 * Change a value here and it changes everywhere (JS reads it directly;
 * CSS receives it as custom properties via `motionVars()`).
 */
export const MOTION = {
  ease: "cubic-bezier(0.16, 1, 0.3, 1)",
  fast: 0.45,
  normal: 0.75,
  reveal: 1.0,
  cinematic: 1.25,
  stagger: 0.12,
  imageScaleFrom: 1.06,
  imageScaleTo: 1.0,
  revealDistance: 35,

  // Scroll reveals (spec §7): [transform distance px, duration s]
  headline: { x: -35, dur: 0.75 }, //   LEFT → RIGHT
  copy: { y: 22, dur: 0.65 }, //        BOTTOM → TOP
  image: { scale: 1.06, dur: 1.1 }, //  FADE + SCALE
  secondary: { x: 35, dur: 0.75 }, //   RIGHT → LEFT
  card: { y: 30, dur: 0.7 }, //         BOTTOM → TOP
  meta: { dur: 0.5 }, //                FADE
  // Trigger when an element's top reaches ~80% of the viewport height.
  revealMargin: "0px 0px -20% 0px",

  // Hero entrance (spec §5): [start s, end s]
  hero: {
    image: [0.2, 1.6],
    nav: [0.6, 1.4],
    title: [0.85, 1.8],
    meta: [1.2, 2.0],
    cta: [1.5, 2.3],
    cube: [0.8, 2.8],
  },

  // Cube (spec §6)
  cubeHold: 1.4, //    s on each frame
  cubeRotate: 0.7, //  s per turn (the screens fade to the next frame meanwhile)
  cubeTilt: 3, //      deg on X — a low camera looking up at the billboard
  cubeYaw: -36, //     deg offset, so the next side always shows (concept angle)
  cubePointer: 4, //   max deg of desktop pointer parallax (total)
  // Billboard tower: HOLD at the concept angle, turn to show the side, back.
  billboardYaw: [-40, -62],
};

/** CSS custom properties for a style={} prop. */
export function motionVars() {
  const m = MOTION;
  return {
    "--ease": m.ease,
    "--dur-headline": `${m.headline.dur}s`,
    "--dur-copy": `${m.copy.dur}s`,
    "--dur-image": `${m.image.dur}s`,
    "--dur-secondary": `${m.secondary.dur}s`,
    "--dur-card": `${m.card.dur}s`,
    "--dur-meta": `${m.meta.dur}s`,
    "--dist-headline": `${m.headline.x}px`,
    "--dist-copy": `${m.copy.y}px`,
    "--dist-secondary": `${m.secondary.x}px`,
    "--dist-card": `${m.card.y}px`,
    "--image-from": m.image.scale,
    "--stagger": `${m.stagger}s`,
    ...Object.fromEntries(
      Object.entries(m.hero).flatMap(([k, [a, b]]) => [
        [`--h-${k}-delay`, `${a}s`],
        [`--h-${k}-dur`, `${b - a}s`],
      ])
    ),
  };
}
