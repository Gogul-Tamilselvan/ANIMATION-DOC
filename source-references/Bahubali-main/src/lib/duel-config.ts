import { makeSequence } from "./sequence";

/**
 * Duel frame sequence (public/frames/duel). `count` is set from the ffmpeg
 * extraction — update it here if the footage is re-processed.
 */
export const DUEL_FRAMES = makeSequence("/frames/duel", 386, 2560, 1180);

export const DUEL_MEDIA = {
  mp4: "/media/duel.mp4",
  poster: "/media/duel-poster.jpg",
  ambient: "/media/duel-ambient.m4a",
} as const;

/** The duel is long and deliberate — more scroll travel than the hero. */
export const DUEL_SCROLL_VH = 620;

/**
 * Beat sheet across the duel's scroll progress (0 → 1):
 *   dark approach → lightning strike → title → the scrubbed fight → exit.
 * Discrete events (lightning, impacts) fire when the scrub crosses these.
 */
export const DUEL_BEATS = {
  /** The tension build reveals a dark, foggy scene up to this point. */
  approachEnd: 0.15,
  /** The strike. */
  lightning: 0.155,
  /** Title "Only One Will Rise." in → hold → out. */
  titleIn: 0.18,
  titleOut: 0.34,
  /** The scrubbed fight occupies this range. */
  fightStart: 0.32,
  fightEnd: 0.95,
  /** Impact moments within the fight (progress) → shake + sparks + audio. */
  impacts: [0.45, 0.57, 0.68, 0.8, 0.89] as number[],
} as const;
