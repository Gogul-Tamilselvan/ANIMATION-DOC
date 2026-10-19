# THE PARADISE — cinematic website

One continuous, cinematic page for *The Paradise*:

1. **Opening film** — autoplays out of darkness, titles timed to the footage.
2. **Chapter II** — the winged man walks out of the dark; crows, side fire, a flash.
3. **Chapter III** — two thunder strikes bring in two figures; the third walks
   through the arch.
4. **The billboard** — an LED tower that turns and fades between frames.
5. **Eye band · story · tiles · "Paradise belongs to the brave"**
6. **Finale** — the name, thunder, fire, and the title burning in.

Built with Next.js (App Router) + React. No UI or animation libraries — CSS 3D,
Canvas 2D and a small WebGL fire shader.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start   # production
```

Requires Node 20.9+.

## Deploy

It's a static page with media in `public/media` — deploy as a standard Next.js
app (e.g. Vercel: import the repo, no settings needed). `/media/*` is served
with a 7-day cache header (`next.config.mjs`); when you replace a media file,
rename it or bump the `V` / `FRAMES_VERSION` constants so browsers refetch.

## Where things live

| What | Where |
| --- | --- |
| Opening film copy, credits, timing | `src/content/film.js` |
| Billboard, sections, finale copy & cue times | `src/content/site.js` |
| Motion timings (reveals, billboard speed) | `src/lib/motion.js` |
| Opening film engine | `src/components/Hero.jsx` |
| Chapters II & III | `src/components/WalkSection.jsx` |
| Billboard | `src/components/site/Billboard.jsx` |
| Finale | `src/components/site/Finale.jsx` |
| Fire shader / lightning | `src/lib/fire.js`, `src/lib/bolt.js` |

## Media pipeline

The original footage is not in the repo (see `.gitignore`); the processed web
versions are. To rebuild them, put the source clips in the project root and run
(needs `ffmpeg`; the cut-outs also need Python with `rembg`, `opencv-python`,
`numpy`, `pillow`):

```bash
npm run media                                   # opening film renditions
python scripts/cutout-walk.py && python scripts/clean-walk.py   # winged man
python scripts/cutout-figure.py <clip.mp4> <name> [fps]        # other figures
```
