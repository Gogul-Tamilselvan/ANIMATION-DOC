/**
 * Microsite content — the layout and copy of the approved concept.
 * Edit here, not in the components.
 *
 * Imagery is real film material only: the Nani key image, frames from the
 * Paradise teaser, the supplied character clips and the arch frame.
 */

const img = (name, w, h, alt, { small = true } = {}) => ({
  src: `/media/site/${name}.webp`,
  srcSet: small ? `/media/site/${name}-800.webp 800w, /media/site/${name}.webp 1600w` : undefined,
  w,
  h,
  alt,
});

const KING = img("king", 1600, 889, "The king in the red jacket and dark glasses");
const CROWD = img("crowd", 1600, 300, "A crowd raising torches", { small: false });
const FIST = img("fist", 1600, 1028, "A silhouette raising his fist against a gold sky");
const GLASSES = img("glasses", 1600, 1028, "Close-up of dark glasses");
const ARENA = img("cast-arena", 900, 1200, "The man in the arena", { small: false });

export const SITE = {
  title: { prefix: "THE", word: "PARADISE" },
  tagline: "Not a place, a feeling",

  nav: [
    { id: "home", label: "Home" },
    { id: "story", label: "Story" },
    { id: "cast", label: "Cast" },
    { id: "world", label: "World" },
    { id: "gallery", label: "Gallery" },
    { id: "trailer", label: "Trailer" },
    { id: "updates", label: "Updates" },
  ],
  langs: ["EN", "TE"],

  hero: {
    star: "Nani",
    director: "A Srikanth Odela film",
    lines: ["Some worlds", "are not meant", "to be heaven."],
    cta: "Watch trailer",
    silhouette: "/media/site/silhouette.webp",
  },

  /**
   * The LED billboard tower (components/site/Billboard.jsx). Each set is one
   * "frame" of the billboard; every turn of the tower fades all its screens
   * to the next set.
   * front      — the key screen, mapped across the front modules
   * strip      — the base module's front
   * sideTop    — right side of the upper module (top → bottom panels)
   * sideMid    — right side of the middle module
   * sideBottom — right side of the base
   * words      — the protruding black box
   */
  billboard: [
    {
      front: { ...img("nani", 399, 501, "Nani in Paradise, red jacket, arm raised", { small: false }), pos: "42% 30%", zoom: 1.22 },
      strip: { image: CROWD, tone: "mono" },
      sideTop: [{ dark: true, h: 22 }, { image: CROWD, tone: "red", pos: "15% 50%", h: 78 }],
      sideMid: [
        { image: CROWD, tone: "red", pos: "85% 50%", h: 30 },
        { image: KING, tone: "mono", pos: "48% 25%", h: 70, script: ["Rage", "Love", "Rebirth"] },
      ],
      sideBottom: { image: CROWD, tone: "mono", pos: "70% 50%" },
      words: ["Freedom", "has", "a", "price"],
    },
    {
      front: { ...KING, pos: "58% 30%" },
      strip: { image: CROWD, tone: "red" },
      sideTop: [{ dark: true, h: 22 }, { image: FIST, tone: "mono", pos: "60% 40%", h: 78 }],
      sideMid: [
        { image: CROWD, tone: "mono", pos: "30% 50%", h: 30 },
        { image: GLASSES, tone: "mono", pos: "40% 50%", h: 70, script: ["Power", "People", "Pain"] },
      ],
      sideBottom: { image: CROWD, tone: "red", pos: "20% 50%" },
      words: ["It's", "not", "over", "yet"],
    },
    {
      front: { ...FIST, pos: "58% 40%" },
      strip: { image: CROWD, tone: "mono" },
      sideTop: [{ dark: true, h: 22 }, { image: CROWD, tone: "red", pos: "50% 50%", h: 78 }],
      sideMid: [
        { image: CROWD, tone: "red", pos: "60% 50%", h: 30 },
        { image: ARENA, tone: "mono", pos: "50% 20%", h: 70, script: ["Man", "Myth", "Music"] },
      ],
      sideBottom: { image: CROWD, tone: "mono", pos: "40% 50%" },
      words: ["Every", "king", "was", "a shadow"],
    },
  ],

  band: {
    image: img("face", 1600, 1028, "Close-up of his eye", { small: false }),
    word: "PARADISE",
    release: ["In cinemas", "2025"], // from the concept — confirm the date
    script: "It's not over yet",
  },

  story: {
    teaser: { image: img("fist", 1600, 1028, "A silhouette with arms outstretched before the crowd"), label: "From the teaser" },
    label: "The story",
    title: ["A", "different", "kind of"],
    titleAccent: "Paradise",
    body: ["Power. People. Pain.", "A man who dares to dream", "in a world that won't forgive.", "This is not just a story.", "It's a revolution."],
    cta: { label: "Explore the world", href: "#world" },
    card: { image: img("cast-arena", 900, 1200, "The man in the arena", { small: false }), script: ["Man", "Myth", "Music"], pager: "01 / 05" },
  },

  tiles: [
    { id: "cast", label: "Characters", action: "Meet them", href: "#world", image: KING, pos: "48% 30%" },
    { id: "world", label: "World", action: "Step inside", href: "#world", image: img("arch", 1600, 676, "The city under the arch", { small: false }), pos: "50% 60%" },
    { id: "music", label: "Music", action: "Feel the beat", href: "#updates", image: img("cast-arena", 900, 1200, "Under the arena lights", { small: false }), pos: "50% 18%" },
    { id: "gallery", label: "Gallery", action: "Moments", href: "#world", image: img("cast-warrior", 900, 1200, "The warrior on the battlefield", { small: false }), pos: "50% 40%" },
  ],

  cta: {
    image: img("cast-warrior", 900, 1200, "A crowd with flags and torches", { small: false }),
    script: ["Paradise", "belongs to", "the brave"],
    button: { label: "Stay updated", href: "#updates" },
    // Placeholder links — point these at the official accounts.
    social: [
      { label: "Instagram", icon: "instagram", href: "#" },
      { label: "YouTube", icon: "youtube", href: "#" },
      { label: "X", icon: "x", href: "#" },
      { label: "Facebook", icon: "facebook", href: "#" },
    ],
  },

  /**
   * The finale — the last footage, autoplaying. Times are VIDEO SECONDS.
   *   name     the star's name surfaces over the wide shot
   *   pre      the small "in" before the title
   *   strikes  thunder
   *   fire     the fire rises / footage darkens from here
   *   title    THE PARADISE burns in
   *   credits  the line under the title
   */
  finale: {
    video: { hi: "/media/finale-1920.mp4", lo: "/media/finale-1280.mp4" },
    name: { kicker: "Natural Star", word: "NANI", at: [7.2, 8.6, 12.4, 13.6] },
    pre: { word: "in", at: [19.7, 20.3] }, // after the strikes, once his face has sunk into shadow
    strikes: [18.9, 19.45],
    fire: [19.1, 21.4],
    title: [20.1, 22.6],
    credits: { line: ["A Srikanth Odela film", "Coming soon"], at: [22.8, 23.9] },
  },

  footer: {
    credit: "A Srikanth Odela film",
    line: "Some worlds never end",
  },
};
