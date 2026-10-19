/**
 * Central configuration for the Baahubali cinematic hero.
 *
 * All timing, framing and asset-path constants live here so the experience can
 * be re-tuned from a single place and future sections can share the same tokens.
 */

/** Frame sequence extracted from the 13s HEVC source (see /public/frames). */
export const FRAMES = {
  /** Total number of frames on disk. */
  count: 390,
  /** First frame index (files are 1-indexed: frame_0001.webp). */
  first: 1,
  /** Native pixel dimensions of every frame (2.5K premium tier). */
  width: 2560,
  height: 1180,
  /** Intrinsic aspect ratio of the footage (~2.169:1, cinematic ultrawide). */
  aspect: 2560 / 1180,
  /** Resolve the public URL for a given 1-indexed frame. */
  src: (i: number) => `/frames/frame_${String(i).padStart(4, "0")}.webp`,
} as const;

/** Transcoded media used for fallbacks, poster and ambience. */
export const MEDIA = {
  /** H.264 MP4 — mobile / reduced-motion fallback and first-paint poster source. */
  mp4: "/media/hero.mp4",
  /** A lit poster frame for instant background before the canvas is ready. */
  poster: "/media/hero-poster.jpg",
  /** Ambient audio track lifted from the source (gated behind a user gesture). */
  ambient: "/media/hero-ambient.m4a",
} as const;

/**
 * Length of the pinned hero measured in viewport heights. Larger = slower,
 * heavier, more deliberate scrub. 340vh gives ~2.4 screens of travel to play
 * the full film frame-by-frame.
 */
export const HERO_SCROLL_VH = 340;

/**
 * Master intro-reveal beat sheet (seconds). Tuned to "breathe": the divine
 * blue glow and particles get ~2.3s over pure black before the footage emerges
 * from within them, then each headline line lands with a long pause.
 */
export const INTRO = {
  atmosphere: 0.3, // Scene Two — divine glow + fog + particles gather over black
  video: 2.6, // Scene Three — the world emerges from within the glow
  nav: 3.2, // navigation ramps from ghost (~20%) to full
  line1: 4.2, // "A Legend"
  line2: 6.4, // "Never Dies."
  line3: 8.6, // "It Awakens."
  indicator: 10.6, // "Scroll to Begin"
} as const;
