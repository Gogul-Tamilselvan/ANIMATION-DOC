# reference/

Source material. Nothing in here is served by the site — these are the inputs
the shipped assets in `public/assets/` were derived from, kept so that any
derivation can be re-run instead of re-guessed.

Two kinds of file live here, and the difference matters if you are cloning this.

---

## Mine — free to re-run, re-crop, re-extract

| file | feeds | via |
|---|---|---|
| `portrait-cutout-source.jpg` | `public/assets/name-cutout.webp`, `public/assets/avatar.webp` | `tools/extract-cutout.py` |
| `studio-source/*.jpeg` | `public/assets/projects/studio-0{1,2,3}.webp` | cropped `cover` into the 1.24 plate |
| `skills-source/*` | `public/assets/skills/*` | edge-flood trim only — nothing recoloured, restyled or redrawn |

The scripts never write back to this folder. `tools/extract-cutout.py` reads
`portrait-cutout-source.jpg` and writes to `public/`, so it is safe to re-run
as many times as you like while tuning thresholds.

---

## Not mine — look, measure, do not reuse

| file | what it is |
|---|---|
| `entire-portfolio.jpg` | another designer's published portfolio, captured whole |
| `hero.jpg` | its cover, at higher resolution for measuring |
| `studio-section.jpg` | its studio section, same |

These are the design reference the layout was measured against. They are here
so the derivations in `src/config/tokens.ts` can be checked against their
source — every ratio in that file was read off these pixel by pixel, and a
number you cannot re-derive is a number you cannot safely change.

**They are reference, not licensed material.** Measure them, compare against
them, judge a change by them. Do not ship them, re-host them, or treat them as
assets of this project. If you are adapting this portfolio for yourself, these
are exactly the files to replace with your own reference — see
[`docs/RECREATE.md`](../docs/RECREATE.md), Phase 2, which walks through
re-deriving every token against a reference of your own.

---

## Unbuilt

`section-05-direction.jpg` is a direction, not an input. Nothing in the current
build derives from it and no measurement in `tokens.ts` refers to it. It is a
dark editorial composition unrelated to the paper material, kept as a note to
self rather than as a spec.
