/**
 * PARADISE — hero content & choreography.
 *
 * Everything a producer / editor may want to change lives here:
 * copy, credits, media sources, shot list and the scroll timeline.
 *
 * All timeline values are expressed in SCROLL PROGRESS (0 → 1) across the
 * hero, except `shots[].t`, which is in VIDEO SECONDS (from the edit).
 */

export const FILM = {
  // Logotype as on the key art: a small crimson "THE" over "PARADISE".
  titlePrefix: "THE",
  title: "PARADISE",

  // ── Credits ────────────────────────────────────────────────────────────
  // Presenter and star are taken from the official poster. The director
  // is not credited on the supplied key art — set it here and it will
  // appear in the billing block (null = hidden).
  credits: {
    presenter: "Sudhakar Cherukuri",
    director: null,
    cast: "Nani",
    status: "COMING SOON",
  },

  // ── Links ──────────────────────────────────────────────────────────────
  links: {
    trailer: "#trailer",
    world: "#world",
    nav: [
      { label: "The Film", href: "#film" },
      { label: "Story", href: "#story" },
      { label: "Cast", href: "#cast" },
      { label: "Trailer", href: "#trailer" },
    ],
  },
};

/**
 * Scrub-ready renditions produced by `npm run media`
 * (H.264, keyframe every 6 frames, no B-frames, no audio).
 */
export const MEDIA = {
  hi: "/media/paradise-1920.mp4",
  lo: "/media/paradise-1280.mp4",
  fps: 30,
};

/**
 * Shot list, measured from the edit with ffmpeg scene detection.
 * `t`  — cut-in time in seconds
 * `fx`/`fy` — focal point (0–1) of the shot. When the viewport is narrower
 * than the footage (phones, portrait tablets) the crop is re-centred on this
 * point, so the subject stays in frame instead of the video just shrinking.
 */
export const SHOTS = [
  { t: 0.0, name: "The walk", fx: 0.5, fy: 0.5 },
  { t: 0.98, name: "The rings", fx: 0.5, fy: 0.45 },
  { t: 2.6, name: "The chain", fx: 0.58, fy: 0.5 },
  { t: 4.07, name: "The glasses", fx: 0.42, fy: 0.5 },
  { t: 6.1, name: "The hand", fx: 0.4, fy: 0.45 },
  { t: 7.1, name: "The fist", fx: 0.52, fy: 0.45 },
  { t: 7.52, name: "The throne", fx: 0.5, fy: 0.5 },
  { t: 8.17, name: "The gaze", fx: 0.46, fy: 0.55 },
  { t: 9.55, name: "The ascent", fx: 0.5, fy: 0.5 },
  { t: 10.58, name: "The king", fx: 0.53, fy: 0.42 },
];

/**
 * AUTOPLAY — the opening plays itself, and THE VIDEO IS THE CLOCK: it plays
 * natively and continuously (never seeked), and the timeline progress p is
 * read back from video.currentTime through SCRUB_MAP. So:
 *   delay     s of darkness while the first line surfaces
 *   darkness  s for the slit to hold before the film starts
 *   slowFrom  video second where the final reveal begins …
 *   slowRate  … and plays at this speed (one smooth rate change)
 *   endHold   s to settle into the end card after the last frame
 */
export const AUTOPLAY = { delay: 3.2, darkness: 1.0, slowFrom: 10.58, slowRate: 0.5, endHold: 1.0 };

/**
 * TIMELINE PROGRESS → VIDEO TIME keyframes  [progress, videoSeconds]
 *
 * This is a piecewise-linear "edit decision list" for the scroll. It is NOT
 * a straight `progress * duration` mapping, because a linear map would give
 * the 1.3s final reveal the same scroll distance as any other 1.3s — and the
 * reveal needs room to breathe. So:
 *   0.00–0.06  darkness. Video parked on frame 0 behind the curtain.
 *   0.06–0.78  the world: ~10.6s of footage.
 *   0.78–0.95  the king: final 1.3s stretched over 17% of the scroll.
 *   0.95–1.00  hold on the last frame for the end card.
 */
export const SCRUB_MAP = [
  [0.0, 0],
  [0.06, 0],
  [0.28, 2.6],
  [0.42, 4.07],
  [0.54, 6.1],
  [0.7, 9.5],
  [0.78, 10.58],
  [0.95, 11.84],
  [1.0, 11.84],
];

/**
 * Text cues. `at` = [fadeInStart, fullyIn, fadeOutStart, fullyOut]
 * in scroll progress. Values > 1 mean "never fades out".
 */
export const CUES = {
  intro: [-1, 0, 0.03, 0.08],
  man: [0.095, 0.12, 0.16, 0.19],
  world: [0.19, 0.215, 0.25, 0.28],
  desire: [0.3, 0.325, 0.37, 0.4],
  face: [0.44, 0.46, 0.51, 0.535],
  title: [0.545, 0.605, 0.675, 0.715],
  tagline: [0.585, 0.615, 0.67, 0.7],
  credits: [0.61, 0.635, 0.675, 0.705],
  enter: [0.715, 0.73, 0.765, 0.782],
  dream: [0.8, 0.82, 0.87, 0.89],
  end: [0.9, 0.955, 2, 3],
};

/** When the chrome (header, HUD) is allowed on screen. */
export const UI_WINDOWS = [
  [0.008, 0.04, 0.775, 0.8], // present during the world, gone for the fire
  [0.93, 0.97, 2, 3], // returns quietly for the end card
];

/** Letterbox bars: [progress, amount 0–1]. 1 = full 2.39:1 scope. */
export const LETTERBOX = [
  [0.0, 0.0],
  [0.72, 0.0],
  [0.8, 1.0],
  [1.0, 1.0],
];

/** The curtain: how much of the frame has opened from the slit. */
export const CURTAIN = [0.055, 0.17];
