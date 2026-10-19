import { makeSequence } from "./sequence";

/**
 * Finale frame sequence (public/frames/finale). Trimmed to 20.8s so the source
 * clip's CapCut end-screen is never shown. `count` is set from the ffmpeg
 * extraction (20.8s @ 24fps).
 */
export const FINALE_FRAMES = makeSequence("/frames/finale", 499, 2560, 1180);

export const FINALE_MEDIA = {
  mp4: "/media/finale.mp4",
  poster: "/media/finale-poster.jpg",
  ambient: "/media/finale-ambient.m4a",
} as const;

/** The uploaded portrait title-card video ("BAAHUBALI — THE ETERNAL WAR"). */
export const TITLECARD_MEDIA = {
  mp4: "/media/titlecard.mp4",
  poster: "/media/titlecard-poster.jpg",
} as const;

/** The climax is the longest chapter, and now carries a full storm + title card. */
export const FINALE_SCROLL_VH = 1200;

/**
 * Beat sheet across the finale's scroll progress (0 → 1):
 *   storm build → final title → last battle → freeze → fade to dark →
 *   STORM CLIMAX → silence → title card.
 */
export const FINALE_BEATS = {
  stormEnd: 0.08, // opening storm gathers
  titleStrike: 0.075,
  titleIn: 0.09,
  titleOut: 0.17,
  /** The scrubbed battle. */
  fightStart: 0.18,
  fightEnd: 0.52,
  /** Freeze the final emotional frame, then fade the battlefield into darkness. */
  freezeEnd: 0.57,
  darkEnd: 0.64,
  /** The storm climax — the biggest visual moment — fills [stormStart, stormEnd2]. */
  stormStart: 0.64,
  stormPeak: 0.8,
  stormEnd2: 0.85,
  /** Sudden silence: lightning stops, near-black, a faint blue glow gathers. */
  silenceEnd: 0.9,
  /** The title-card video reveals and holds as the true ending. */
  cardIn: 0.9,
  cardFull: 0.955,
  /** Internal lightning flashes within the opening clouds. */
  stormFlashes: [0.025, 0.045, 0.065] as number[],
  /** Major battle impacts → shake + shockwave + sparks + bass. */
  impacts: [0.26, 0.34, 0.42, 0.49] as number[],
  heavyImpacts: [0.34, 0.49] as number[],
} as const;
