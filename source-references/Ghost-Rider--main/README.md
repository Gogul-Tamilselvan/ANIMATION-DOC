# Spirit of Vengeance — An Interactive Ghost Story

Not a website — a supernatural film you can touch.

## Chapter I — The Awakening (hero experience)

1. **Darkness.** A true black screen. Nothing else.
2. **Embers.** Faint motes wake at the base of the void.
3. **Hellfire.** Procedural fire — domain-warped fbm noise, not particles — climbs
   and engulfs the screen.
4. **Burn-through.** The sheet of fire eats through itself like film stock: noise-eaten
   holes with glowing charred rims unveil the hero beneath.
5. **The Rider.** A full-bleed cinematic frame with a tunable camera. One
   fullscreen WebGL pass renders the scene: the looping footage is placed by a
   framing rig (see `FRAMING` in `js/reveal.js`) — `zoom` is camera distance
   (1 = footage exactly covers the viewport; the default 0.8 pulls the shot two
   steps back for breathing room; wherever the footage ends, it dissolves into
   shader-built smoke and ember-light, so the scene always reaches every edge
   with no visible boundary), `focus` is the point of the frame the camera cares
   about (the Rider's face) and `anchor` is where that point sits in the
   viewport. Never stretched, never distorted, recomputed on resize.
   Tune live: `SOV.stage.setFraming({ zoom: 0.9 })`.
6. **The man beneath.** Hover the Rider: a molten burn-hole follows the cursor on a
   damped spring — flickering ember rim, char shadow, sparks, heat refraction —
   dissolving the skull to reveal the hidden portrait. The portrait is pinned to the
   skull via a face-space affine map, so his eyes surface exactly where the skull's
   eyes burn away. The hole grows the longer you hold him under your gaze; leaving
   reverses it gracefully. On touch: press and hold.

The footage loops invisibly: two copies of the video crossfade in the shader before
either reaches its end.

## Chapter II — The Ride Through Hell (scroll-directed sequence)

Scrolling is earned: the page stays locked until the opening completes, then a cue
appears. Chapter II is an 880vh track with a pinned full-viewport WebGL stage. The
16-second anamorphic chase footage (`assets/video/ride.mp4`, transcoded from
`1st video phase 2 .mov`) never plays — the visitor's scroll is the projector:

- Scroll maps to a critically-damped-spring progress value that scrubs
  `video.currentTime` (blob-loaded; a new seek is only issued when the last one
  has landed). The footage is stored **all-intra** (every frame a keyframe), so a
  random seek decodes exactly one frame — measured ~5 ms — and consecutive frames
  **micro-dissolve** in the shader (~90 ms) instead of popping. Scrolling up
  rewinds; the world is a pure function of progress, so it reverses exactly.
- Progress + scroll velocity drive the environment in-shader: heat distortion,
  3-tap radial speed-blur, ember density and speed, edge fire licking into the
  frame, a warming contrast grade, and a tightening vignette.
- Cursor adds a subtle camera lean and parallax on the captions.
- Original copy, revealed by a passing-fire sweep (background-clip text), timed to
  the dolly-out: "First you feel the heat. / Then you hear the chain. / By the
  time you see him whole— / —it is already too late."
- The header chapter label follows the story (Ch. I → II → III).
- After the sequence: a minimal landing panel with `bg-loop.mp4` as dim ambience
  ("The road goes on.").

Modular: swap `videoSrc` / `crop` / captions in `CONFIG` (`js/ride.js`) without
touching the interaction logic.

## Interlude — The Hell Cycle (bike showcase) — sits between Ch. II and Ch. III

A pinned 1150vh track (`js/bike.js`), three movements, all scroll-driven:

- **0.00–0.34 — the approach.** `assets/video/bike-transition.mp4` (13.2 s,
  transcoded all-intra from `Bike Transition (2).mov`), scrubbed by scroll,
  full-bleed with no frame. Swapping the footage is a one-line `src` change.
- **0.34–0.44 — the ignition.** A hellfire flare plus an `Atmos` shockwave
  carries one clip into the next, so the two never hard-cut.
- **0.44–1.00 — the showcase.** `assets/video/bike-showcase.mp4` (transcoded
  all-intra from `Bike video.mp4`) rotates under the scroll while the eight
  specification panels surface **one at a time** — each holds the stage alone,
  then dissolves into the next. Copy lives in `SPECS`; the choreography reads
  the array's length, so adding or rewording entries needs no code change.

Nothing autoplays, nothing loops, and every value is a pure function of
progress, so the whole chapter rewinds exactly.

## Chapter III — The Becoming (diagonal → horizontal → title → transformation)

One pinned 950vh track (`js/becoming.js`), four distinct movements, all pure
functions of the same spring-smoothed scroll progress used by the ride. Each
movement is a different cinematic gesture — never the same animation twice:

The eight frames are generated from the `IMAGES` array in `js/becoming.js` and
shown **in sequence, 1 → 8**: images 1–4 ride the diagonal, 5–8 the row. To swap,
reorder or extend the chapter, edit that array — the choreography reads its
length and needs no other change. An entry with `src: null` renders an empty
frame that keeps its place in the sequence.

- **0.00–0.34 — diagonal.** Images 1–4 glide from lower-right to upper-left, each
  with its own depth (speed and scale). Choreography lives in `TRAIN`.
- **0.34–0.66 — horizontal.** A completely different movement: images 5–8 aligned
  in a single row across the middle of the screen sweep left → right, measured in
  real pixels so the travel is responsive. Each card lifts, scales and brightens
  as it crosses the centre of frame, then dims as it leaves — a focus pass rather
  than a flat slide.
- **0.42–0.55 — the title.** Darkness settles; "The Becoming — the birth of the
  Spirit of Vengeance" breathes in with a slow blur dissolve and an
  almost-imperceptible tracking exhale.
- **0.54–1.00 — the transformation.** `assets/video/transform.mp4` plays
  full-bleed: the entire viewport, no frame, card or border of any kind. It never
  autoplays and never loops — scroll is the projector. The scrub is frame-accurate
  against the all-intra store and is a pure function of progress, so scrolling up
  rewinds it exactly (measured: 1.41 → 6.47 → 11.53 → 16.59 → 20.95 s forward,
  identical values back). `object-fit: cover` fills the viewport at the original
  ratio with the subject centred; `MEDIA.zoom` (1 = exact cover) tunes the crop —
  live via `SOV.becoming.setZoom(0.9)`.

Because the transformation is the chapter's subject it holds the longest stretch
of scroll. The section grew to 1400vh to make room, so the diagonal, row and
title movements keep almost exactly the travel they always had.

**The world it travels through** (`js/atmos.js`) — one fullscreen pass carries
the whole environment for a single draw call: hellfire rimming the edges of the
screen, embers rising, slower glowing ash drifting sideways, thin smoke moving
through, heat distortion warping the fire and smoke it belongs to, and occasional
light flashes off the flames. Two heavy burning chains pass through the dark — one
swings in over the diagonal, one slides across as the row travels — and each
hand-off between movements fires `pulse()`: a shockwave that briefly lights the
world and scatters sparks. Intensity rises with chapter progress, and the centre
of the stage is deliberately kept clear so the imagery always stays the subject.

## Chapter IV — The Archive (interactive cinematic wall)

A living wall of scenes (`js/gallery.js`), not a gallery grid. Wireframe stage:
every element is a placeholder, but the full layout and interaction exist.

- **Content is data, never markup.** The wall is generated from the `ARCHIVE`
  array (`id / title / kind / src`). `mountMedia()` renders a still or a looping
  clip depending on the `src` extension — nothing else changes. Columns are
  rebuilt from the same data on breakpoint change (3 columns → 2 at ≤720px), so
  nothing is hardcoded to a layout.
- **Media** — `assets/img/archive/arc-01…09.jpg`, from the uploads named
  *one…nine*. Round-robin distribution puts them in reading order across the
  wall: `01·02·03 / 04·05·06 / 07·08·09`. Stills load **eagerly**: the wall
  travels by transform, which does not reliably wake `loading="lazy"` images —
  they would drift past as blank cards.
- **Infinite opposed motion.** Three vertical columns travel continuously in
  alternating directions (↑ ↓ ↑ — set per column in `MOTION`, one sign each).
  Each track holds enough duplicate sets to overfill its column, and the offset
  wraps on the exact measured distance between set starts, so the repeat point
  is never visible. Motion is rAF- and time-based (not CSS animation) so it can
  be eased rather than switched.
- **Ambient world.** A WebGL layer behind the wall carries hellfire pooling at
  the floor, drifting embers, slow smoke and a light sweep; a `focus` uniform
  lifts the glow while a scene is open. Burning-chain dividers run between the
  columns with fire travelling down them.
- **Every card is a doorway.** There is no viewer, modal or overlay. Clicking
  any card ignites it (ember border, glow, light sweep) while the rest of the
  archive dims and the wall eases almost to rest — then the story continues into
  Chapter V. The chosen entry is passed to `onAdvance(item, cardEl)` and on into
  `playTransition(nextEl, item)`, so Chapter V can later open on that specific
  scene without the interaction logic changing. Afterwards `release()` restores
  the wall, so returning to the archive finds it alive again.
- **Hand-off to Chapter V.** `playTransition()` — a molten seam splits the
  screen and an ember veil wipes the archive away; the jump itself happens under
  the opaque veil so the landing is exact and never seen. Deliberately a
  placeholder, isolated in one exported function so the real transition can
  replace it wholesale.

## Chapter V — Judgement (scroll-directed film) — *wireframe*

A pinned 620vh section (`js/film.js`). The scroll is the projector: no autoplay,
no looping, and every value is a pure function of progress, so scrolling up
rewinds exactly. Smoothing is the shared `SpringProgress` (`js/scroll.js`) — the
same critically-damped spring as the ride, so the whole site moves in one
language.

- **Media** — `assets/video/judgement.mp4` (28.4 s, transcoded all-intra at
  30 fps from `main video.MOV`), played **full-bleed**: the entire viewport, no
  container, border, padding or margin. `object-fit: cover` fills the screen at
  the original ratio with the subject centred.
- The video settles in over the first 10% and dissolves out over the last 10%,
  so the hand-off into the four vertical panels is a fade, never a cut
  (measured: 1 → 0.65 → 0.22 → 0).
- The scrub is frame-accurate and a pure function of progress, so it rewinds
  exactly (measured: 0.71 → 7.09 → 14.17 → 21.26 → 27.64 s forward, identical
  values back). Blob-loaded so seeks hit local memory.
- The chapter title and the caption track ride over the footage; the placeholder
  HUD (timecode, rail, "final footage drops in here") has been retired.
- **To swap the footage:** change `MEDIA.src` in `js/film.js`. Nothing else
  changes.

## Chapter VI — The Final Scenes (assembling panels) — *wireframe*

A pinned 620vh section (`js/frames.js`) built from the `SCENES` array. Four tall,
narrow vertical panels are **assembled** one at a time — never swapped. Each
rises into its slot, locks there and stays; by the last step all four stand side
by side as one composition, with the burning dark visible in the gaps between
them.

- The four steps occupy the first 88% of the section (`ASSEMBLY_END`); each panel
  slides in over the first ~78% of its own step, then holds at rest.
- Each panel holds a **living scene**: a muted, looping clip that autoplays the
  moment its panel locks and pauses when scrolled back below its step. The whole
  chapter also suspends playback while it is off-screen, so nothing ever runs
  unseen.
- **Media** — `assets/video/final/scene-01…04.mp4`, from the four `Video N.MOV`
  uploads. Those arrive as 4K ultra-wide files that are actually **pillarboxed**:
  a 9:16 portrait image centred in a 3840-wide frame with black bars either side.
  They are cropped to the real content (`crop=888:1574:1476:2` and friends) and
  scaled to 720 wide, so the panels show sharp full-frame portrait footage rather
  than an upscaled sliver. Regenerate with `cropdetect` if the sources change.
- `object-fit: cover` fills each panel with no bars and no distortion; a per-scene
  `focus` aims the crop (`SOV.frames.setFocus(3, "40% 50%")`).
- Each panel carries `.ff-media` (video seam), `.ff-overlay` (future overlays),
  `.vc-cap` (captions) and a transport bar. Swap a `src` in `SCENES` and the
  choreography is untouched.

## Closing credits

The footer does not arrive — it **emerges**. The last 10% of Chapter VI drives an
`--emerge` custom property on `#credits`, lifting and resolving the credits, the
ember pool *and the closing scene* out of the final frame as it fades. Chapter
list, wordmark and a "Ride again" control that returns to the top.

- **Media** — `assets/video/footer.mp4` (27 s, from `Footer video.mov`), covering
  the whole footer with `object-fit: cover`: no bars, no padding, no distortion,
  subject centred. Encoded with a normal GOP rather than all-intra, since this
  one plays rather than scrubs (5.7 MB).
- Muted, looping, and it **autoplays only while the footer is on screen** — an
  IntersectionObserver starts it on entry and pauses it on exit, so it never runs
  unseen.
- Readability is handled twice over: a radial + vertical scrim between the
  footage and the credits, plus a text-shadow on the credits themselves, so every
  line holds on the footage's brightest frames rather than only the dark ones.

## Assets

- `assets/video/skull-loop.mp4` — Ch. I looping character footage
- `assets/img/portrait.jpg` — the hidden face beneath the fire
- `1st video phase 2 .mov` (root) — Ch. II source footage (16 s anamorphic chase;
  HEVC/QuickTime — browsers cannot seek it, so it is not served directly)
- `assets/video/ride.mp4` — the same footage transcoded for scrubbing
  (H.264 **all-intra** at 30 fps, faststart — every frame is a keyframe so every
  seek is a single ~5 ms decode; regenerate with
  `ffmpeg -i "1st video phase 2 .mov" -an -vf fps=30 -c:v libx264 -crf 21
  -preset slow -g 1 -bf 0 -pix_fmt yuv420p -movflags +faststart
  assets/video/ride.mp4` if the source changes) — the Ch. II sequence
- `video 3.mov` (root) — Ch. III transformation source (21 s, HEVC/QuickTime —
  browsers cannot seek it, so it is not served directly)
- `assets/video/transform.mp4` — the same footage transcoded for scrubbing
  (H.264 **all-intra** at 30 fps, faststart; regenerate with
  `ffmpeg -i "video 3.mov" -an -vf fps=30 -c:v libx264 -crf 22 -preset medium
  -g 1 -bf 0 -pix_fmt yuv420p -movflags +faststart assets/video/transform.mp4`)
- `main video.MOV` → `assets/video/judgement.mp4` — Ch. V full-screen intro
  (all-intra for scrubbing)
- `Video 1…4.MOV` → `assets/video/final/scene-01…04.mp4` — Ch. VI panel loops
  (pillarbox cropped away, see Ch. VI notes)
- `assets/img/scenes/scene-01…08.jpg` — Ch. III image sequence
  (**scene-07 is absent** — "Image 7" arrived as a saved web page, not an image)
- `assets/video/bg-loop.mp4`, `assets/video/intro.mp4`, `Bike video.mp4`,
  `Ghost Rider intro.mp4` (root) — currently unused (available for future beats)

## Running it

```bash
python -m http.server 5173
```

Then open http://localhost:5173 (or run `start.bat`, or use the `ghost-rider`
launch config). A server is required — ES modules and video textures don't run
from `file://`.

## Structure

```
index.html            markup: header, title system, hint, hidden media sources
styles/main.css       design system: deep black / charcoal / burnt red / molten ember
js/gl.js              WebGL helpers + shared GLSL noise (hash / value noise / fbm)
js/fire.js            Ignition — the opening hellfire + burn-through overlay
js/reveal.js          Stage — fullscreen compositor: environment, footage, face reveal
js/audio.js           procedural fire ambience (WebAudio, no audio files; off by default)
js/ride.js            Chapter II — scroll-scrubbed cinematic sequence
js/bike.js            Interlude — Hell Cycle approach, ignition, showcase + specs
js/atmos.js           shared supernatural environment (fire, embers, smoke, blasts)
js/scroll.js          shared spring-smoothed scroll primitive
js/becoming.js        Chapter III — diagonal, horizontal row, title, transformation
js/gallery.js         Chapter IV — infinite archive wall, viewer, Ch. V hand-off
js/main.js            orchestration: asset gate, GSAP timeline, loop crossfade,
                      custom cursor, film grain, pointer bindings, scroll unlock
assets/               skull loop video + hidden portrait (+ posters)
```

## Notes

- **Sound** — toggled in the header. Synthesized live: brown-noise rumble +
  band-passed crackle bursts that swell while the reveal is active.
- **Accessibility** — `prefers-reduced-motion` skips the pyrotechnics and arrives
  gently. A skip control appears during the intro. WebGL-less browsers get a
  dignified static fallback.
- **Scroll is never withheld.** The page opens with `body.locked` so the intro
  plays uninterrupted, but the unlock is idempotent and has three failsafes:
  first scroll intent (wheel / touch / key) completes the opening and releases
  immediately, a 12 s wall-clock ceiling releases regardless, and a tab that was
  hidden through the intro returns unlocked. A stalled intro can never trap the
  visitor on the hero — every chapter stays reachable.
- **Dev** — append `?hold` to pause the opening timeline at 0; drive it from the
  console via `SOV.tl.seek(t, false)` / `SOV.stage`.
- Face registration constants (crop, anchors, scale) live in `js/reveal.js` as
  uniforms — tuned against the real footage.
