export type ProphecyVariant = "emerge" | "lightning" | "dust" | "thunder";

export type ProphecyTitle = {
  id: string;
  text: string;
  variant: ProphecyVariant;
  /** Scroll-progress window [start, end] this title alone owns. */
  window: [number, number];
  /** Absolute scroll-progress where this title's discrete flourish fires. */
  beat: number;
};

/**
 * Four prophecy titles, each owning its own slice of the scroll with a black
 * gap between windows so two are never visible at once. Each has a distinct
 * reveal variant (see Prophecy.tsx for the handcrafted timelines).
 */
export const PROPHECY_TITLES: ProphecyTitle[] = [
  { id: "kingdom", text: "Every Kingdom Has A Beginning.", variant: "emerge", window: [0.03, 0.25], beat: 0.06 },
  { id: "warrior", text: "Every Warrior Has A Destiny.", variant: "lightning", window: [0.3, 0.51], beat: 0.32 },
  { id: "sacrifice", text: "Every Sacrifice Shapes A Legend.", variant: "dust", window: [0.56, 0.74], beat: 0.58 },
  { id: "remembered", text: "Only One Will Be Remembered.", variant: "thunder", window: [0.79, 0.995], beat: 0.82 },
];

/** Long, breathing scroll so each prophecy title truly owns the screen. */
export const PROPHECY_SCROLL_VH = 760;
