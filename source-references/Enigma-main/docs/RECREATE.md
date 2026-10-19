# Rebuilding this from zero

`README.md` says *how it is built*. `BRIEF.md` says *why it looks like this*.
This file is the third one: **the order it was built in, and the prompts that
built it** — so the whole thing can be reproduced from an empty folder, either
by hand or by driving an AI agent.

Read it top to bottom once before starting. The order matters more than any
single instruction in it: several phases only work because an earlier phase
established the ground they stand on.

---

## Before you start

### What you must bring

The code is portable. The *content* is not — these are yours, and no prompt can
invent them:

| you supply | used for | shape |
|---|---|---|
| a studio portrait, full body, plain backdrop | section 03 die-cut + the contact note's avatar | shot against an evenly lit, **desaturated** wall. Cream, grey, white. Never a coloured or busy backdrop |
| 3 photographs of your work or space | section 04 Polaroids | 4:3, cropped `cover` into a 1.24 plate |
| a short clip of you working | section 02 video plate | shot against a **bright** backdrop, subject darker than it. See the key band below |
| 6 tool logos | section 02 skills grid | roughly square, transparent or flat-padded |
| a design reference you are matching | every measurement in `tokens.ts` | one high-resolution still of the composition you want |
| your copy | all of it | name, headings, education, experience, links |

The portrait and the clip both carry a hard technical requirement, and both are
cheaper to reshoot than to fix in code:

- **The portrait backdrop must be neutral, and unlike the clothing.** The
  extraction floods inward from the border and guards on saturation. A white
  shirt on a cream wall already needs a depth guard to survive; a *coloured* or
  patterned wall has no fix.
- **The clip's subject must be darker than its background**, with a clear gap
  between them. The key is a luminance band placed in that gap. Overlap them
  and there is no band to place.

### What the machine needs

Node 20+. Python 3 with Pillow and NumPy only if you are re-running the cut-out
extraction.

---

## The shape of the work

Nine phases. Each ends somewhere you could stop and still have a coherent page —
which is the point: a phase that goes wrong is thrown away alone, rather than
unpicked from everything built after it.

```
0  scaffold           Next 15, React 19, TS, Tailwind v4, self-hosted fonts
1  the paper          the substrate everything else is printed on
2  measure            read the reference, write tokens.ts
3  the cover          the display word, the face slot, the face rig
4  the second layer   scroll-scrubbed arrow, mark, signature
5  hello              three columns, the video plate, the skills grid
6  the black sheet    the tear, the marquee, the die-cut portrait
7  the studio         three Polaroids, handwriting, lightbox
8  the last page      LET'S CONNECT, the signature, the final tear
9  passes             responsive, reduced motion, accessibility, hydration
```

Phases 1 and 2 look like the least visible work and are the most load-bearing.
Everything after them is placement on a surface with known coordinates. Rush
them and every later phase becomes eyeballing.

---

## The prompts

Written to be pasted at an agent one at a time, in order; each assumes the
previous one landed. Where a prompt says *measure*, the agent genuinely has to
open the image and read pixels — accepting an eyeballed number there is how the
whole thing turns into a template.

The single most important instruction, and it belongs at the top of the very
first message of the session:

> Build this as a piece of paper, not as a page. At every decision ask: does
> this read as something physical that was designed, or as a website? If a
> treatment could appear on any SaaS landing page, it is wrong here. No
> gradients, no glassmorphism, no rounded cards, no heavy shadows, no animation
> without a reason. The whitespace is the composition — do not fill an area
> because it is empty.

Keep it visible. Re-paste it whenever the work drifts; it is the only prompt
here worth repeating.

---

### Phase 0 · Scaffold

> Set up a Next.js 15 App Router project with React 19, TypeScript and Tailwind
> v4 via `@tailwindcss/postcss`. Add Framer Motion and Lenis.
>
> Self-host the fonts — no Google Fonts link, no network dependency at first
> paint. I need a variable grotesque with a **width axis** (Archivo: weight
> 100–900, width 62–125%) and one handwriting face that is upright, rounded and
> whose letters do not join (Architects Daughter). Put the `.woff2` files in
> `public/fonts` and declare them with `@font-face` and `font-display: swap`.
>
> In `globals.css`, put the design system inside `@layer components`. This is
> not stylistic: unlayered CSS outranks every Tailwind layer, so an unlayered
> rule will silently beat a utility class on the same element and you will lose
> an hour to it later.
>
> Create `src/config/` with three files that nothing outside them duplicates:
> `site.ts` for every string of copy, `assets.ts` for every file path, and
> `tokens.ts` for every measurement. No component may hard-code any of the three.

The width axis is not optional. The display word is fitted to the reference by
*width*, not by letter-spacing, and a font without that axis cannot hit the ratio.

---

### Phase 1 · The paper

> Build the paper substrate. Paper is not a background colour — generate it as
> four stacked SVG layers:
>
> 1. warm off-white stock, `#f3f1eb` — never pure white
> 2. a ruled grid at a **fixed pixel pitch**, masked by low-frequency noise so
>    the ink density varies across the sheet
> 3. creases via `feDiffuseLighting`
> 4. fine fibre
>
> The grid pitch is fixed px and does not scale with the viewport, because a
> printed grid does not scale with the browser.
>
> Critically: **one sheet runs the full height of the document**, as a
> `PaperRun` wrapper — not one sheet per section. Two sheets meeting produce a
> dead straight tonal seam at the boundary, which is the one thing physical
> paper never does. Sections are printed onto the run; they do not carry their
> own paper.
>
> Ink is `#121211`, never pure black. Accent red is sampled off my reference,
> not picked.

Then, before anything is printed on it:

> Build torn edges as generated geometry, not a drawn asset: a slow sweep, a
> medium tremor, a fine fray, and occasional sudden notches, all driven by a
> seed. Then apply a fractal displacement filter to fray the silhouette at pixel
> level, add a white fibre rim, and cast the upper sheet's shadow onto the one
> below.
>
> Two rules. **Round every generated coordinate before it reaches an
> attribute** — `Math.sin` disagrees at the last bit between Node and Chrome and
> one ULP is a hydration mismatch. And **the shape must overfill its box**: the
> fray displaces the straight edge that closes the path, so closing it on the
> boundary opens a hairline seam right across the page.

---

### Phase 2 · Measure the reference

This is the phase people skip. Do not.

> Open my reference image and measure it pixel by pixel. Do not estimate. I
> want, in reference-pixels, on a stated reference width:
>
> - the display word's **ink span** — first ink column to last, not the layout
>   box — and its cap height and baseline y
> - the bounding box of anything sitting inside the word
> - the gap that thing sits in, measured ink-to-ink between its neighbours
> - every secondary label's cap height, and its baseline offset from the main
>   cap line
>
> Then convert all of it to ratios of the viewport width and write them into
> `tokens.ts` **with the derivation in a comment beside each number**, so a
> future change can be judged against the source instead of against taste.
>
> Now solve the type rather than choosing it: find the font width-axis value and
> tracking where `ink-span ÷ cap-height` equals the reference's ratio. Then,
> since ink span is a fixed multiple of font-size at that width, divide the
> target span fraction by that multiple to get the display size in `vw`. Show me
> both ratios so I can see they match.

For the record, what this produced here — your numbers will differ, the method
will not:

```
reference width 1397px
PORTFOLIO ink   159 → 1242   (1083 wide = 77.5% of viewport)
cap height      101px, baseline y 433
face ink        x 760 → 969, y 266 → 478   (very nearly square)
the gap, F ink to L ink: 193px
eyebrow         cap 20px, baseline 14px above the cap line
2026            cap 31px — its cap TOP aligns with the eyebrow's, so it hangs lower

solved: Archivo width 118%, tracking −0.02em → ratio 10.725 (reference 10.723)
        ink span = 7.400 × font-size → 0.775 ÷ 7.400 = 10.47vw
```

---

### Phase 3 · The cover

> Build the cover. The word assembles letter by letter over a 7% grey proof of
> itself, leaving a hole where one letter should be. A beat later, the
> illustration is placed into that hole.
>
> **The illustration is a glyph, not an overlay.** Make its slot an inline-block
> of zero height inside the text flow, so its bottom edge lands exactly on the
> text baseline, and hang the artwork off that edge in `em`. Do not position it
> absolutely against the word. It must be structurally incapable of coming loose
> from the word at any viewport or any asset size.
>
> Four fifths of this sheet is empty paper and that emptiness is the
> composition. Do not fill it.

Then the rig, which earns its own prompt:

> Support the face asset in two forms behind one config key: a single flat
> image, or four layers on **one shared canvas** — same width, same height,
> nothing re-cropped — `base` (head, hair, brows, nose, everything static),
> `eyes` (whites and irises only), `lids` (the closed shape, drawn over eyes),
> `mouth`.
>
> Until real artwork exists, render a hand-drawn SVG portrait with the full rig
> live — blink, squint, iris tracking — so the motion can be judged now rather
> than after hand-off.

---

### Phase 4 · The second layer

> On scroll, and only on scroll, uncover a second layer on the cover: a curved
> hand-drawn arrow descending from under the face, a small red mark, and my
> signature.
>
> **Scrub it, do not trigger it.** Every value is a `useTransform` off the
> hero's own scroll progress, so the ink follows the wheel — stop half way and
> the arrow stays half drawn; scroll back up and it un-draws. A scroll listener
> that starts a timeline looks identical for one second and then stops obeying,
> and that is the whole difference between an animation and an interaction.
>
> Draw the arrow as a single path, sweep first and arrowhead second, so
> normalising to `pathLength: 1` makes the head draw last at no extra cost.
>
> Stagger the three across the range so they arrive in sequence, not together.

The score, as a starting point:

```
rest   path 0.00 drawn   mark 0     name 0
15%    path 0.11          mark 0     name 0
35%    path 0.85          mark 0     name 0
42%    path 1.00          mark 0.5   name 0
55%    path 1.00          mark 1     name 0.77, rising
```

Note what this costs: the cover now carries no scroll affordance at all until
you scroll. That is what "the hero should initially feel clean" asks for. If you
want a quiet cue back, add it here — but do not add it *and* keep the gesture,
because a generic indicator plus a hand-drawn one doing the same job is one job
too many.

---

### Phase 5 · Hello

> Build the introduction as three columns where **hierarchy does all the work**:
> the greeting enormous, one bold line, grey body copy, and two headings at one
> shared size. No cards, no rules, no icons on the education entries, no
> containers of any kind.

The video plate is the hard part of this phase:

> The left frame holds a moving picture that must not read as one. No border, no
> corners, no card shadow — **no rectangle at all**. No play button, no
> controls, no timeline. Autoplay muted, loop, play inline.
>
> The move that makes it work: **key the clip's backdrop out on luminance**, so
> the paper is not behind the artwork, it is inside it. The real ruling, the real
> creases and the real fibre show through around the figure because they are the
> page's own, at the page's own scale and phase.
>
> Use an alpha key, **not** `mix-blend-mode: multiply`. Blending only reaches the
> nearest isolated group, and between the video and the sheet there are half a
> dozen stacking contexts — the reveal's opacity, the parallax transform, the
> z-index lifting the plate over the torn edge. Any one of them silently breaks a
> blend. Alpha composites all the way down.
>
> **Measure the band, do not guess it.** Sample the brightest part of the subject
> and the darkest part of the backdrop, and put the transition between them. Tell
> me both numbers.
>
> Then: a soft, wide darkening low in the box to put back the contact shadow the
> key took with the floor. Cursor parallax capped at ~4px. Surface it on scroll
> with opacity and a breath of scale and **no travel** — a plate that slides in
> is a card; a plate that fades up out of the grain was always in the paper.
>
> Playback is viewport-aware: fetch nothing until it is within a screen, pause
> when it leaves, and retry once on first interaction if autoplay is refused.

Here the skin peaked at 0.567 and the darkest backdrop was 0.782, so the band
sits at **0.62 → 0.78**. Verify by sampling the rendered page inside and outside
the invisible box — they should differ by about 1/255, below perceptual
threshold.

Poster frame:

```bash
ffmpeg -ss 0 -i public/assets/videos/frame-artwork.mp4 -frames:v 1 -vf scale=540:-1 -q:v 4 public/assets/videos/frame-artwork-poster.jpg -y
```

And the logos, which is mostly a prompt about restraint:

> Place the six logos as **the elements themselves**. No tile, no card, no
> invented container, no filter, no recolouring. The set will not be uniform —
> some files carry rounded tiles, one is a bare glyph — and that is correct;
> leave it.
>
> Only trim flat padding, and trim it by **flooding inward from the edges**,
> never by keying a colour: a flood only removes background actually connected to
> the edge, so white *inside* a mark can never be punched out by accident. Keep
> the originals untouched in `reference/`.
>
> Every cell square, every logo contained. Add one optical `scale` per logo — a
> bare glyph reads smaller than a filled tile of the same height, and a square
> tile reads larger than a rounded one.

---

### Phase 6 · The black sheet

> Lay a second sheet — near-black, `#0c0d0c`, lifted toward the reference's
> measured tone by the screened crease and fibre printed on top — across the
> paper run, torn along its top and bottom edges. The tear is how you see the
> first sheet again underneath.
>
> This section is built on one contrast: **the type moves, the person does
> not.** The portrait gets an entrance and then holds absolutely steady while the
> poster behind it keeps travelling. Animate both and it is a carousel; animate
> neither and it is a photograph.

The marquee:

> Drift the phrase left to right off both edges as a **plain CSS animation on a
> stable node**. The hard requirement is that it never restarts — not on scroll,
> not on resize, not on re-render, not on hover.
>
> CSS makes each of those fall away structurally rather than by workaround:
> animations do not care about the viewport, so no observer gates it; the node is
> never remounted and `animation-name` never changes, so React cannot restart it;
> travel is a **percentage of the track**, so a resize changes the distance but
> not the progress and it re-lays-out mid-stride instead of jumping; and there is
> no hover handler at all.
>
> Size the type in `vw` so the track scales with the viewport and one fixed
> duration gives constant perceived speed at every width.
>
> Three copies, not two — the loop shifts by exactly one copy, and three keeps
> the viewport covered at the reset even when a clamp caps the type on a very
> wide screen.
>
> Run one copy about 1.26 screens wide, so that at the right moment it splits
> either side of the figure and reads `WORD — person — NAME`.
>
> Under reduced motion the drift stops and the typography stays exactly where it
> is. The setting stops movement; it does not delete a section.

Verify it by measuring, not watching: the animation's `currentTime` must climb
monotonically across a scroll, a resize and a hover, with no reset.

The die-cut, the most failure-prone thing in the build:

> Cut my portrait off its studio backdrop with a re-runnable script that never
> writes to the source. Four things are load-bearing — the naive version fails
> visibly on each:
>
> - **Seed the flood densely along the border at a low threshold**, every ~24px.
>   One global tolerance cannot work: a white shirt is chromatically closer to a
>   cream backdrop than to anything else in the frame, so any threshold wide
>   enough to clear the backdrop floods the shirt through the collar. Local seeds
>   let each region flood against its own local tone.
> - **A depth guard, not just a colour test.** The shirt is backdrop-ish too. It
>   survives because it sits ~150px from any backdrop — depth protects it where
>   colour cannot.
> - **A saturation guard.** Widening the colour test to catch the wall shadow
>   behind the shoulder also catches lit skin at the silhouette edge — and since
>   the die-cut edge is generated *from* the alpha, every hole prints as a red
>   squiggle on the face. The backdrop and its shadow are neutral; skin is not.
> - **Despill.** Un-premultiply the soft edge against the cream it was shot on,
>   or every semi-transparent pixel keeps a halo the moment it lands on black.
>
> Print the output's width and height on every run.
>
> Generate the red die-cut outline in CSS from the image's **own alpha** using
> `feMorphology` — a true dilation, not stacked drop-shadows, so the outline
> stays even around concave shapes, and its square kernel leaves exactly the
> faceted cut-with-scissors edge. Read `SourceAlpha`, so it works on a
> placeholder today and on a transparent PNG tomorrow with no change.
>
> Layer black paper → drifting type → cut-out on top with genuinely transparent
> surroundings, so the letters pass *behind* the body rather than being hidden by
> a rectangle.

And the move that saves it from reading as a passport photo:

> **Sandwich him between two sheets.** Black behind, and the white sheet below
> masked over his lower body with the *same* rip that draws the torn edge — same
> seed, same roughness, same authored width, both stretched with
> `preserveAspectRatio="none"`, so the two curves are literally the same curve.
>
> This is structural, not decorative. His suit does not end because his body
> ends, it ends because the photograph was cropped there. Left visible, the
> die-cut closes underneath him in a straight line and the silhouette becomes a
> rectangle with a rounded top — the exact thing a cut-out must never look like.
> Running him under the paper removes the false edge entirely.
>
> Set explicit `width`/`height` on the image from config. Without them a lazily
> loaded `h-auto` image deadlocks: no reserved height means the browser never
> counts it as near the viewport, so it never loads, so it never gets a height,
> and the portrait silently disappears.

---

### Phase 7 · The studio

> The quiet after the black sheet. Three Polaroids laid on the paper at different
> angles, a handwritten note under each, click to enlarge.
>
> **Every angle, drop, shadow weight and slant is an authored value in config —
> a hand, not a seed.** Do not randomise them. Randomness reads as a bug; a
> decision reads as a person.
>
> The handwriting sits under the frame, not on it, and is upright and unjoined —
> the hand of someone labelling a print, not a script font.

---

### Phase 8 · The last page

> Not a footer. The call to action at cover scale, and **the heading itself is
> the button** — no rectangle, no fill, no pill. The identity drifts behind it, a
> signature sits below, and then the page physically tears away at the bottom.

---

### Phase 9 · The passes

Four sweeps over the finished page, in this order.

> **Responsive.** Do not scale the desktop composition down. Give phones and
> tablets their own compositions: on phone the word takes more of the width and
> the labels move into normal flow above it with real space, because both hit
> their legibility floors at that size and an em-derived gap that small puts them
> on top of the letters. Ride the lock-up higher so the signature has somewhere
> to live. On tablet, keep the portrait beside the greeting and put the two lower
> blocks side by side.

> **Reduced motion.** Under `prefers-reduced-motion: reduce`, stop the loops, the
> drift, the parallax, the smooth scrolling and the custom cursor, and resolve
> every reveal instantly. It must never remove content.
>
> Two traps. Use my own `usePrefersReducedMotion`, **not** Framer's
> `useReducedMotion` — Framer's returns `null` on the first render, which is the
> only render that matters for a mount animation, so every `reduced ? … : …`
> branch silently takes the animated path. And **never let the preference reach
> the `initial` prop**: `initial` is serialised into the SSR style attribute and
> React does not patch style mismatches on hydration, so the element stays
> invisible forever. Branch on `transition` and `animate` instead.

> **Accessibility.** Semantic headings, a skip link, focus-visible outlines that
> invert on the dark sheet, alt text and `sr-only` labels on every decorative
> graphic, and an `aria-label` on the display word so its per-letter spans are
> never read out one letter at a time.

> **Hydration and cascade.** Check the console is clean on a hard reload. Round
> every generated coordinate. Confirm nothing outside `@layer components` defines
> a property a utility class is expected to win. Confirm no element Framer
> animated is being styled by a rule that its leftover inline `opacity: 1` would
> beat — put dependent CSS on a node Framer does not touch.

---

## The verification loop

Every phase ends the same way, and this is as much part of the method as the
prompts are:

1. Run **one** dev server, and check which port it actually took. A stale server
   holding 3000 serves an old build and sends you hunting bugs that are not there.
2. Screenshot the section at desktop, tablet and phone — after scrolling the
   document top to bottom, so every scroll-triggered reveal has fired.
3. Put the screenshot **beside the reference** and compare ratios, not vibes.
4. Read the console. A hydration warning is never cosmetic here.
5. Toggle reduced motion and confirm the section still has all its content.

`tools/shoot.mjs` does step 2 for you:

```bash
npm run shoot -- hero 1440 900 0 4200
```

```bash
npm run shoot -- whole 1440 900 0 4200 full
```

Never run `next build` while `next dev` is running — they share `.next` and the
result is a broken mixture.

---

## The eight rules, as a checklist

Each cost a visible defect before it was understood. `BRIEF.md` has them with
full context; this is the version to keep beside you while building.

1. Never let the motion preference reach a rendered attribute (`initial`, `data-*`).
2. Do not use Framer's `useReducedMotion`.
3. Framer leaves inline styles behind — they beat your stylesheet.
4. Round generated geometry before it reaches an attribute.
5. Torn edges must overfill their box.
6. Reserve the box on lazily-loaded images.
7. Scroll-linked means scrubbed, not triggered.
8. The design system lives in `@layer components`.

---

## If you are adapting rather than reproducing

The three config files are the whole surface. `site.ts` (copy), `assets.ts`
(files), `tokens.ts` (geometry) — change those and nothing else, and you have a
different person's portfolio with the same physics.

New sections drop into the list in `src/app/page.tsx` and inherit the paper
automatically; nothing above them changes. Selected Work, Process and Experiments
were left out here for exactly that reason.

What does **not** survive being swapped without re-derivation: every number in
`tokens.ts` (they belong to one reference image), the video key band (belongs to
one clip), and the extraction thresholds (belong to one backdrop). Re-run Phase 2
against your own reference.
