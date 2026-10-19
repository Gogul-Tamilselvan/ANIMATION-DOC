# Baahubali — An Interactive Cinematic Experience

You didn't open a website. You entered the opening scene of an epic.

A scroll-driven cinematic film that lives in the browser — four seamless chapters
that flow into one another through pure black, with no visible cuts:

1. **The Hero** — a black void breathes into divine blue light; the footage emerges
   and a three-stage headline reveals: *A Legend · Never Dies · It Awakens.*
2. **The Duel** — a lightning-struck battle, scrubbed frame-by-frame by your scroll,
   with camera push, handheld motion, impact shockwaves and sparks.
3. **The Prophecy** — pure cinematic typography; four monumental titles, revealed
   one at a time, each with its own handcrafted animation.
4. **The Finale** — the last battle, a full-viewport storm climax, then silence and
   the title card: *Baahubali — The Eternal War.*

Every uploaded video is transformed into an interactive sequence — never a plain
embedded player. The scroll controls the emotion, not just the animation.

## Tech

**Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger ·
Lenis** — plus a synthesized Web Audio cue engine (thunder, impacts, drones), a
DPR-aware canvas frame-scrub renderer, and procedural atmospheres (volumetric
light, fog, embers, lightning) — all GPU-accelerated and lazy/progressively loaded.

The whole experience is **100% client-rendered** and ships as a **static export**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Turn sound on (bottom-left) and scroll slowly from the top.

## Build & deploy

```bash
npm run build      # static export → out/
```

Deploy the `out/` folder to any static host. See **[DEPLOYMENT.md](DEPLOYMENT.md)**
for a full step-by-step guide (GitHub + Netlify).

## Notes

- **Highest-fidelity assets:** scroll frames are extracted at **2560px (2.5K)**;
  the title card is native resolution; videos are high-bitrate H.264.
- **Performance:** frames stream in progressively and draw the nearest loaded
  frame, off-screen canvases pause, and everything animates on the compositor to
  hold 60fps.
- **Accessibility:** honours `prefers-reduced-motion` and degrades to a light
  video fallback on mobile.
- The original source clips live in `_source/`; regeneration commands (ffmpeg) are
  in [DEPLOYMENT.md](DEPLOYMENT.md).

---

*Built with Claude Code. Respecting the original visual identity of the footage,
transformed into an interactive cinematic experience.*
