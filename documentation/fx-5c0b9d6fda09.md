# boot2 — original sequence

ID: fx-5c0b9d6fda09

## Visual preview
[Open the original live scene](/p/cinematic-portofilo-main/). Trigger: Component mount or source timeline clock. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Original authored boot2 motion and interactions. Inspect the attached complete source, local imports and styles together.

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[cinematic-portofilo-main/src/scene2/boot2.js:1](../source-references/cinematic-portofilo-main/src/scene2/boot2.js) (through line 98). Original project metadata and licensing files are retained in source-references/cinematic-portofilo-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
WebGL, GLSL, requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/cinematic-portofilo-main/ on the library server. To reuse the exact scene in another site, copy public/projects/cinematic-portofilo-main, source-references/cinematic-portofilo-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Original authored boot2 motion and interactions. Inspect the attached complete source, local imports and styles together.
2. const SEAM = 0.45;   // seconds of veil on each side of the wrap

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-5c0b9d6fda09/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-5c0b9d6fda09/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
// Scene two's lifecycle — the supplied film, presented.
//
// The section IS the reference video, played as delivered (video stream
// untouched; only the audio track was dropped and the moov atom moved up
// front for instant start). What this file adds is presentation: the film
// arrives from black when the section is reached, decodes only while it is
// actually on screen, and a veil breathes to black across the loop point so
// the 10-second wrap is never seen as a cut.
//
// The procedural WebGL version of this room (universe.js, ribbon.js,
// particles.js, shaders2.js) is parked, not deleted — swap this module's
// implementation back if the live, pointer-reactive variant is ever wanted.

const SEAM = 0.45;   // seconds of veil on each side of the wrap

export async function initUniverse() {
  const section = document.getElementById('universe');
  const film = document.getElementById('uniFilm');
  const veil = document.getElementById('uniVeil');
  if (!section || !film || !veil) return null;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = { visible: false, raf: 0, entered: false };

  const play = () => {
    film.play().catch(() => {
      // autoplay refused: arm a one-shot retry on the first real interaction
      const retry = () => { film.play().catch(() => {}); };
      window.addEventListener('pointerdown', retry, { once: true });
      window.addEventListener('scroll', retry, { once: true });
    });
  };

  // ---- the loop seam ------------------------------------------------------
  // rVFC only fires while frames are actually being decoded, so this costs
  // nothing when the section is off screen or the film is paused
  const watchSeam = () => {
    const tick = () => {
      if (!state.visible) return;
      const d = film.duration || 10;
      const t = film.currentTime;
      const toEnd = d - t;
      const dip = Math.min(1, Math.min(t, Math.max(toEnd, 0)) / SEAM);
      // fully dark only in the last/first breath of the wrap
      veil.style.opacity = state.entered ? String((1 - dip) * 0.92) : '1';
      state.raf = film.requestVideoFrameCallback
        ? film.requestVideoFrameCallback(tick)
        : requestAnimationFrame(tick);
    };
    state.raf = film.requestVideoFrameCallback
      ? film.requestVideoFrameCallback(tick)
      : requestAnimationFrame(tick);
  };

  new IntersectionObserver((entries) => {
    for (const e of entries) {
      state.visible = e.isIntersecting;
      if (e.isIntersecting) {
        if (!state.entered) {
          state.entered = true;
          section.classList.add('is-on');
          veil.style.opacity = '0';
        }
        if (reduced) {
          // honour the preference: hold the film as a still
          film.currentTime = Math.min(6.5, (film.duration || 10) * 0.6);
          film.pause();
          veil.style.opacity = '0';
        } else {
          play();
          watchSeam();
        }
      } else {
        film.pause();
      }
    }
  }, { threshold: 0.30 }).observe(section);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') film.pause();
    else if (state.visible && !reduced) play();
  });

  film.addEventListener('error', () => section.classList.add('is-fallback'),
    { once: true });

  // warm the film once the page is otherwise idle, so scrolling into the
  // section never waits on a 3 MB fetch
  window.addEventListener('load', () => {
    if (!state.entered && film.preload !== 'auto') {
      film.preload = 'auto';
      film.load();
    }
  }, { once: true });

  return { film, section };
}

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-5c0b9d6fda09/SKILL.md).
