# Spirit of Vengeance — Technical Documentation

An interactive cinematic experience built around Ghost Rider. Scroll is the
projector: the visitor directs a film rather than reads a page.

Built with vanilla ES modules, WebGL and GSAP. No framework, no build step.

---

## 1. Project Overview

### Creative vision

The visitor should never feel they opened a website. They enter a supernatural
film that only moves when they move. Every chapter is a scene; scrolling is the
playhead; the page furniture (headers, buttons, scrollbars) recedes until only
the story is left.

### Design philosophy

- **Forged in fire.** One palette throughout — deep black, charcoal, burnt red,
  dark crimson, hellfire orange, molten ember. No bright whites, no colourful
  gradients. Defined once as CSS custom properties in `styles/main.css`.
- **Restraint over spectacle.** Effects frame the subject, never compete with it.
  The centre of every stage is deliberately kept clear so imagery and footage own
  it; atmosphere lives at the edges.
- **Typography as set dressing.** Italiana for chapter titles, Cinzel for
  in-scene captions, Cormorant Garamond for whispered lines, Inter for chrome.
  Text over footage always carries a scrim or shadow so it survives the brightest
  frame, not just the dark ones.
- **Nothing is a rectangle.** Video is full-bleed or feathered into darkness.
  Where a frame exists, it is a deliberate composition (the archive wall, the
  final panels), never a default card.

### Cinematic storytelling approach

The story runs in chapters with a title card discipline: an interlude, six
chapters and closing credits. The header quietly reports where the visitor is.
Copy is original throughout — written for this experience, never lifted from the
films — and always minimal: a line, not a paragraph.

### UX principles

- **Scroll is earned, but never withheld.** The opening plays uninterrupted, then
  scrolling unlocks. Three independent failsafes guarantee release even if the
  intro stalls (see §6).
- **Reversibility.** Every scroll-driven value is a pure function of progress, so
  scrolling back retraces the scene exactly. Nothing is a one-way animation.
- **Nothing plays unseen.** Every renderer and video pauses when its chapter is
  off-screen.
- **Progressive disclosure.** Specifications, captions and panels arrive one at a
  time. The visitor is never handed a wall of information.

### Interaction philosophy

The primary interaction is always the scroll. Secondary interactions are subtle
and optional: a cursor that swells over interactive scenes, a face that surfaces
under the pointer, a card that ignites when chosen. No interaction blocks
progress, and no interaction requires discovery to finish the story.

---

## 2. Project Structure

Flow order (top to bottom):

| # | Section | `id` | Height | Module |
|---|---------|------|--------|--------|
| 1 | Hero Experience | `#hero` | 100dvh | `reveal.js`, `fire.js` |
| 2 | Cinematic Intro (The Ride) | `#ride` | 880vh | `ride.js` |
| — | Bike Showcase (Interlude) | `#bike` | 1150vh | `bike.js` |
| 3 | Character Transformation | `#becoming` | 1400vh | `becoming.js` |
| 4 | Archive Gallery | `#gallery` | 100dvh | `gallery.js` |
| 5 | Cinematic Timeline | `#phase5` | 620vh | `film.js` |
| 6 | Final Vertical Panels | `#frames` | 620vh | `frames.js` |
| — | Footer / Credits | `#credits` | 84vh | `main.js` |

---

### Phase 1 — Hero Experience (`#hero`)

**Purpose.** Establish the world and deliver the signature interaction.

**Experience.** Black screen → embers wake → procedural hellfire climbs and
engulfs → the sheet of fire burns through itself, unveiling the Rider. Moving the
cursor over him opens a molten hole that dissolves the skull to reveal the man
beneath.

**Assets.** `assets/video/skull-loop.mp4` (looping character footage),
`assets/img/portrait.jpg` (the hidden face).

**Scroll behaviour.** None — this chapter is time-based (a GSAP timeline). Scroll
is locked until it completes, then a cue appears.

**Animations.** Ignition and burn-through are a procedural fire shader
(`fire.js`). The character is composited in a fullscreen WebGL pass (`reveal.js`)
with a framing rig (`FRAMING`: zoom / focus / anchor).

**Transitions.** The burn-through *is* the transition — fire eats the overlay and
the hero is behind it. Type surfaces out of the burn.

**Integration.** Ends with a scroll cue; the hero pauses its renderers once
scrolled past.

---

### Phase 2 — Cinematic Intro (`#ride`)

**Purpose.** Hand control to the visitor for the first time.

**Experience.** A pinned chase sequence the visitor scrubs frame by frame.

**Assets.** `assets/video/ride.mp4` (from `1st video phase 2 .mov`).

**Scroll behaviour.** Scroll maps to a critically-damped spring, which scrubs
`currentTime`. Forward advances, backward rewinds, exactly.

**Animations.** Progress *and scroll velocity* drive heat distortion, a radial
speed-blur, ember density, edge fire, a warming grade and a tightening vignette.

**Transitions.** Eased exposure fade at both ends.

**Future placeholders.** None — fully assetted.

---

### Bike Showcase — The Hell Cycle (`#bike`)

**Purpose.** Reveal the machine before its rider.

**Experience.** Three movements: an approach clip, an ignition burst, then the
machine rotating under the scroll while its specifications surface.

**Assets.** `assets/video/bike-transition.mp4` (from `Bike Transition (2).mov`),
`assets/video/bike-showcase.mp4` (from `Bike video.mp4`).

**Scroll behaviour.** Both clips scroll-scrubbed, section pinned, no autoplay, no
looping.

**Animations.** Hellfire flare + `Atmos` shockwave between the clips.
Specification panels reveal **one at a time** (verified: never more than one
prominent), each dissolving into the next.

**Future placeholders.** `SPECS` copy is placeholder text — the choreography
reads the array length, so entries can be added, reworded or removed freely.

**Integration.** Runs to darkness, handing into Chapter III.

---

### Phase 3 — Character Transformation (`#becoming`)

**Purpose.** The chapter the whole story turns on.

**Experience.** Four movements: a diagonal train of memories, a horizontal row,
the chapter title, then the transformation itself full-screen.

**Assets.** `assets/img/scenes/scene-01…08.jpg` (images 1–8 in sequence;
**scene-07 is absent**, see §3), `assets/video/transform.mp4` (from `video 3.mov`).

**Scroll behaviour.** One pinned track, spring-smoothed. The transformation is
scroll-scrubbed full-bleed; the earlier movements are progress-driven transforms.

**Animations.** Per-frame depth on the diagonal; a focus pass on the row; a blur
dissolve with a tracking exhale on the title. The environment (`atmos.js`) runs
over everything: edge hellfire, embers, drifting ash, smoke, heat distortion,
light flashes, plus two burning chains and a shockwave at each hand-off.

**Future placeholders.** Slot 7 renders an empty frame holding its place in the
sequence — set `IMAGES[6].src` when the real image exists.

---

### Phase 4 — Archive Gallery (`#gallery`)

**Purpose.** A living archive; the visitor chooses how the story continues.

**Experience.** Three columns of scene cards travel continuously in opposing
directions (↑ ↓ ↑). Choosing any card ignites it and carries the story onward.

**Assets.** `assets/img/archive/arc-01…09.jpg` (uploads *one*…*nine*).

**Scroll behaviour.** None — motion is autonomous and continuous, rAF-driven so
it can be eased rather than switched. It pauses when the section is off-screen.

**Animations.** Seamless infinite loop (duplicate sets, wrap on the measured
distance between set starts — the repeat point is never visible). Ambient WebGL
layer plus burning-chain dividers.

**Transitions.** Choosing a card fires `playTransition()`: a molten seam splits
the screen and an ember veil wipes the archive away. The jump happens under the
opaque veil, so the landing is exact and never seen.

**Future placeholders.** Card titles/kinds are invented placeholder copy and do
not describe the current imagery.

---

### Phase 5 — Cinematic Timeline (`#phase5`)

**Purpose.** The judgement — a single sustained scene under the visitor's hand.

**Experience.** A full-screen film with no container, scrubbed by scroll, with a
caption track surfacing over it.

**Assets.** `assets/video/judgement.mp4` (from `main video.MOV`).

**Scroll behaviour.** Pinned; frame-accurate scrub; no autoplay, no looping.

**Transitions.** Dissolves out over the final stretch into the panels — never a
cut.

**Future placeholders.** `CAPTIONS` copy is easily replaced.

---

### Phase 6 — Final Vertical Panels (`#frames`)

**Purpose.** The closing composition — the story assembled in one frame.

**Experience.** Four tall panels arrive one at a time and **lock in place**,
building a single composition rather than replacing each other.

**Assets.** `assets/video/final/scene-01…04.mp4` (uploads `Video 1…4.MOV`).

**Scroll behaviour.** Pinned; each panel slides into its slot over its own step
and stays. Reverses exactly.

**Animations.** Rise + scale + blur resolve per panel; ember border and light
sweep once live.

**Playback.** Unlike the scrubbed chapters these are **living scenes**: muted,
looping, autoplaying when their panel locks, paused when scrolled back — and the
whole chapter suspends when off-screen.

**Integration.** The final 10% drives the footer's emergence.

---

### Footer — Closing Credits (`#credits`)

**Purpose.** End the film, not the page.

**Experience.** The credits *emerge* out of the final panels: content, ember pool
and the closing scene all resolve together as `--emerge` rises.

**Assets.** `assets/video/footer.mp4` (from `Footer video.mov`).

**Playback.** Muted, looping, autoplays while visible, pauses on exit.

**Readability.** A radial + vertical scrim plus a text-shadow on the credits, so
every line holds on the footage's brightest frames.

---

## 3. Asset Documentation

### In use

| Asset | Source upload | Used by | Behaviour |
|---|---|---|---|
| `assets/video/skull-loop.mp4` | — | Hero | Looping, invisibly crossfaded between two copies |
| `assets/img/portrait.jpg` | `Ryan Gosling.jpg` | Hero | Revealed under the cursor via face-space mapping |
| `assets/video/ride.mp4` | `1st video phase 2 .mov` | Phase 2 | Scroll-scrubbed, all-intra |
| `assets/video/bike-transition.mp4` | `Bike Transition (2).mov` | Bike | Scroll-scrubbed, all-intra |
| `assets/video/bike-showcase.mp4` | `Bike video.mp4` | Bike | Scroll-scrubbed, all-intra |
| `assets/img/scenes/scene-01…08.jpg` | `Image 1…8.jpg` | Phase 3 | Sequential; 1–4 diagonal, 5–8 row |
| `assets/video/transform.mp4` | `video 3.mov` | Phase 3 | Scroll-scrubbed, full-bleed, all-intra |
| `assets/img/archive/arc-01…09.jpg` | `one…nine.jpg` | Phase 4 | Eager-loaded, infinite columns |
| `assets/video/judgement.mp4` | `main video.MOV` | Phase 5 | Scroll-scrubbed, full-screen, all-intra |
| `assets/video/final/scene-01…04.mp4` | `Video 1…4.MOV` | Phase 6 | Muted, looping, autoplay while active |
| `assets/video/footer.mp4` | `Footer video.mov` | Footer | Muted, looping, autoplay while visible |

### Known gaps

- **Image 7 is missing.** The upload arrived as `Image 7.html` (a saved web page,
  not an image). Slot 7 in Phase 3 holds its place as an empty frame. To fix:
  save the image as `assets/img/scenes/scene-07.jpg` and set `IMAGES[6].src` in
  `js/becoming.js`.
- **Image 6 is low resolution** (235×156) and looks soft at cinematic scale.
- **Archive card titles** are placeholder copy and do not match the new imagery.

### Present but unused

`assets/video/bg-loop.mp4`, `assets/video/intro.mp4`,
`assets/img/poster-*.jpg` — superseded by later phases; retained for future use.

### Transcoding workflow

Uploads arrive as HEVC/QuickTime, which browsers can decode but **cannot seek**.
Any scroll-scrubbed clip must be re-encoded **all-intra** (every frame a
keyframe) so each seek is a single-frame decode (~5 ms measured):

```bash
ffmpeg -i "SOURCE.mov" -an -vf fps=30 -c:v libx264 -crf 22 -preset medium \
  -g 1 -bf 0 -pix_fmt yuv420p -movflags +faststart assets/video/OUT.mp4
```

Clips that simply **play** (Phase 6 panels, footer) use a normal GOP instead —
far smaller, and scrub performance is irrelevant:

```bash
ffmpeg -i "SOURCE.mov" -an -vf "scale=1280:-2" -c:v libx264 -crf 24 \
  -preset medium -pix_fmt yuv420p -movflags +faststart assets/video/OUT.mp4
```

Check for pillarboxing before encoding — several uploads were portrait footage
centred in a 4K ultra-wide frame:

```bash
ffmpeg -ss 10 -i "SOURCE.mov" -vf cropdetect=24:2:0 -frames:v 40 -f null -
```

---

## 4. Technical Architecture

### Folder structure

```
index.html              single page; every section in story order
styles/main.css         one stylesheet; design tokens at the top
js/
  main.js               orchestration: asset gate, timeline, rAF loop, wiring
  gl.js                 WebGL helpers + shared GLSL noise (hash/value/fbm)
  scroll.js             SpringProgress + beat/ease helpers (shared primitive)
  atmos.js              shared supernatural environment (fire/embers/smoke/blast)
  fire.js               Hero ignition + burn-through shader
  reveal.js             Hero compositor + face reveal
  ride.js               Phase 2
  bike.js               Bike Showcase
  becoming.js           Phase 3
  gallery.js            Phase 4 + transition to Phase 5
  film.js               Phase 5
  frames.js             Phase 6 + footer emergence
assets/
  video/                chapter footage (+ final/ for Phase 6 panels)
  img/                  portrait, scenes/ (Phase 3), archive/ (Phase 4)
```

### Component hierarchy

`main.js` owns the single `requestAnimationFrame` loop and calls each chapter's
`update(dt, time)`. Chapters never touch each other; they only touch their own
section. Adding a chapter means: a `<section>`, a module with
`update()`/`resize()`, and three lines in `main.js`.

### Scroll system

`SpringProgress` (`js/scroll.js`) converts a section's scroll range into a 0–1
value through a **critically-damped spring** — it eases into motion and glides to
rest, identical in both directions, with no overshoot. This is why the
experience feels like a film timeline rather than a scrollbar. Chapters II and
III carry their own copy of the same maths (they predate the shared module and
were deliberately left untouched).

Video scrubbing rules, applied consistently:
- seek only when the previous seek has landed (`!video.seeking`);
- seek only when the delta exceeds one frame (`1 / fps`);
- blob-load the file so seeks hit local memory.

### Animation architecture

Everything scroll-driven is a **pure function of progress** — no timelines
holding state, no one-way tweens. That single rule is what makes every chapter
reversible. Time-based motion is reserved for ambience (breathing glows, drifting
embers) and the opening sequence.

Effects that would cost a draw call each are folded into one fullscreen shader
per chapter (`atmos.js`, and the per-chapter fragment shaders).

### Placeholder strategy

Every chapter exposes a single **asset seam**:

| Chapter | Seam |
|---|---|
| Bike | `VIDEOS.transition.src`, `VIDEOS.showcase.src`, `SPECS` |
| Phase 3 | `IMAGES[].src`, `MEDIA.videoSrc` |
| Phase 4 | `ARCHIVE[].src` (still *or* clip — detected by extension) |
| Phase 5 | `MEDIA.src`, `CAPTIONS` |
| Phase 6 | `SCENES[].src`, `.focus` |

A `null` src renders an elegant placeholder that behaves identically to the real
thing, so layout and interaction can be finished before footage exists.

### Asset replacement workflow

1. Transcode (see §3) into `assets/`.
2. Change the one `src` in the chapter's config array.
3. Nothing else — choreography reads array lengths, and layout is independent of
   the asset's dimensions (`object-fit: cover` everywhere).

### Performance considerations

- One rAF loop for the whole site; chapters early-return when off-screen.
- Every renderer and every video pauses when its section leaves the viewport.
- DPR capped (1.25–1.5) on shader canvases.
- Video textures re-upload only when the frame actually changed.
- Shader branches skipped when their effect is inactive (e.g. the hero's burn
  hole when `heat ≈ 0`).
- Film grain redraws every 4th frame at quarter resolution.
- Archive stills load **eagerly**: the wall travels by transform, which does not
  reliably wake `loading="lazy"` images.

### Reusable components

`SpringProgress` (scroll → eased progress), `Atmos` (environment + `pulse()`),
`gl.js` (program building, fullscreen triangle, shared noise GLSL), and the
`mountMedia()` seam pattern repeated in every chapter.

---

## 5. Accessibility & Resilience

- `prefers-reduced-motion` skips the pyrotechnics and arrives gently.
- WebGL-less browsers fall back to the plain video for the hero.
- Every chapter is wrapped in `try/catch` in `main.js` — one failing renderer
  cannot take down the rest of the story.
- Archive cards are keyboard-focusable and respond to Enter/Space.

---

## 6. Notes for future development

- **Scroll unlock has three failsafes** (`main.js`): first scroll intent, a 12 s
  wall-clock ceiling, and a visibility-change check. A stalled intro can never
  trap the visitor on the hero. Do not remove these.
- **`overflow-x: clip`, not `hidden`,** on `html, body`. `hidden` creates a
  scroll container and silently breaks every `position: sticky` pin.
- **`?hold`** pauses the opening timeline at 0 for inspection; `window.SOV`
  exposes every chapter instance for live tuning.
- **Audio**: `js/audio.js` provides an optional, synthesized fire ambience behind
  the header's Sound toggle, off by default. Later direction was "no audio" — the
  module is retained but dormant, and can be removed by deleting the import, the
  toggle and the file.
