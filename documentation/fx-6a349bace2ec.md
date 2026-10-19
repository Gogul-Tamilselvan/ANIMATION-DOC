# boot6 — original sequence

ID: fx-6a349bace2ec

## Visual preview
[Open the original live scene](/p/cinematic-portofilo-main/). Trigger: Component mount or source timeline clock. Target: .f-cap. Status: target found · motion unverified.

## Description
Original authored boot6 motion and interactions. Inspect the attached complete source, local imports and styles together.

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[cinematic-portofilo-main/src/scene6/boot6.js:1](../source-references/cinematic-portofilo-main/src/scene6/boot6.js) (through line 169). Original project metadata and licensing files are retained in source-references/cinematic-portofilo-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Canvas 2D, requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/cinematic-portofilo-main/ on the library server. To reuse the exact scene in another site, copy public/projects/cinematic-portofilo-main, source-references/cinematic-portofilo-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Original authored boot6 motion and interactions. Inspect the attached complete source, local imports and styles together.

Source conditions: []
Related files: src/scene6/finale.js, src/scene6/timeline6.js

## Reusable implementation
[Context player](../animations/visual-treatments/fx-6a349bace2ec/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-6a349bace2ec/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
// The finale's lifecycle: the last scene of the film, the reference image
// brought alive. Layer order (back to front): the plate canvas (wordmark +
// red fog, staged) -> the man's canvas (the artwork's own matted figure +
// a foreground veil) -> the editorial captions and the functional row.

import { createGL } from '../gl/renderer.js';
import { Finale } from './finale.js';
import { sample6, T6 } from './timeline6.js';

const damp = (v, to, k, dt) => v + (to - v) * (1 - Math.exp(-k * dt));

export async function initFinale() {
  const section = document.getElementById('fin');
  const back = document.getElementById('finBack');
  const front = document.getElementById('finMan');
  if (!section || !back || !front) return null;

  const glB = createGL(back);
  const glF = glB ? createGL(front, { alpha: true }) : null;
  if (!glB || !glF) {
    section.classList.add('is-fallback', 'is-set');
    return null;
  }

  const fin = new Finale(back, glB, front, glF);
  try {
    const meta = await fetch('public/fin/fin.json').then((r) => r.json());
    fin.manBox = meta.man;
  } catch { /* the default box matches the shipped extraction */ }
  await fin.load();

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const caps = [...section.querySelectorAll('.f-cap')];
  caps.forEach((el, i) => el.style.setProperty('--li', String(i)));

  // ---- frame 2 -------------------------------------------------------------
  // The closing scene's second still. It slides in from the left under
  // scroll control once its image exists; until then the machinery stays
  // dormant and the footer is exactly the single-frame finale.
  const stage1 = document.getElementById('finStage1');
  const dim = document.getElementById('finDim');
  const frame2 = document.getElementById('finFrame2');
  const frame2Img = document.getElementById('finFrame2Img');
  let frame2Ready = false;
  if (frame2 && frame2Img) {
    // canonical home first, then the naming pattern the reference images
    // use; while the image is absent each miss logs one benign 404
    const candidates = [
      'footer%202nd%20image.jpg',
      'public/fin/frame2.jpg',
      'Footer%20image%202.jpg',
    ];
    (function tryNext(i) {
      if (i >= candidates.length) return;
      const probe = new Image();
      probe.onload = () => {
        frame2Img.src = candidates[i];
        frame2.hidden = false;
        frame2Ready = true;
      };
      probe.onerror = () => tryNext(i + 1);
      probe.src = candidates[i];
    })(0);
  }
  const sstep = (v) => v * v * v * (v * (v * 6 - 15) + 10);   // smootherstep
  let p2 = 0;                                    // damped frame-2 progress

  let resizeId;
  function place() {
    fin.resize(window.innerWidth, window.innerHeight,
      Math.min(window.devicePixelRatio || 1, 2));
    section.classList.toggle('is-portrait',
      window.innerWidth / window.innerHeight < 0.75);
  }
  place();
  window.addEventListener('resize', () => {
    clearTimeout(resizeId);
    resizeId = setTimeout(place, 140);
  });

  const ptr = { tx: 0, ty: 0, x: 0, y: 0, inside: false };
  section.addEventListener('pointermove', (e) => {
    const r = section.getBoundingClientRect();
    ptr.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    ptr.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    ptr.inside = true;
  }, { passive: true });
  section.addEventListener('pointerleave', () => { ptr.inside = false; });

  const state = { started: 0, running: false, visible: false, raf: 0, last: 0 };

  const frame = (now) => {
    if (!state.running) return;
    const dt = Math.min(0.05, (now - state.last) / 1000 || 0.016);
    state.last = now;
    const t = reduced ? T6.live + 2 : (now - state.started) / 1000;
    const s = sample6(t);

    ptr.x = damp(ptr.x, ptr.inside ? ptr.tx : 0, 2.6, dt);
    ptr.y = damp(ptr.y, ptr.inside ? ptr.ty : 0, 2.6, dt);
    fin.par.x = ptr.x;
    fin.par.y = ptr.y;
    fin.render(t, s);

    // frame 2: scroll position -> damped progress -> eased entrance. The
    // damping is what makes a wheel's stepped deltas feel like a camera
    // move; the deadzone leaves frame 1 a settled beat before the change.
    if (frame2Ready) {
      const r = section.getBoundingClientRect();
      const room = section.offsetHeight - window.innerHeight;
      const raw = room > 4 ? Math.min(1, Math.max(0, -r.top / room)) : 0;
      p2 = reduced ? raw : damp(p2, raw, 6.0, dt);
      const e = sstep(Math.min(1, Math.max(0, (p2 - 0.08) / 0.78)));
      frame2.style.transform = `translate3d(${((e - 1) * 103).toFixed(3)}%, 0, 0)`;
      if (!reduced && e > 0.001 && e < 0.995) {
        frame2.style.filter =
          `blur(${((1 - e) * 6).toFixed(2)}px) brightness(${(0.72 + 0.28 * e).toFixed(3)})`;
      } else if (frame2.style.filter) {
        frame2.style.filter = '';
      }
      // frame 1 is pushed gently aside and dimmed as the new frame covers it
      if (stage1) stage1.style.transform = `translate3d(${(e * 4.5).toFixed(3)}%, 0, 0)`;
      if (dim) dim.style.opacity = (e * 0.5).toFixed(3);
    }

    if (s.caps > 0) section.classList.add('is-caps');
    if (s.bar > 0) section.classList.add('is-bar');
    state.raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (state.running) return;
    state.running = true;
    state.last = performance.now();
    if (!state.started) state.started = performance.now();
    state.raf = requestAnimationFrame(frame);
  };
  const stop = () => { state.running = false; cancelAnimationFrame(state.raf); };

  new IntersectionObserver((entries) => {
    for (const e of entries) {
      state.visible = e.isIntersecting;
      if (e.isIntersecting) start(); else stop();
    }
  }, { threshold: 0.30 }).observe(section);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stop();
    else if (state.visible) start();
  });

  window.__shot6 = async (name = 'finale', at = null) => {
    const t = at !== null ? at : (performance.now() - state.started) / 1000;
    fin.render(t, sample6(t));
    const flat = document.createElement('canvas');
    flat.width = back.width;
    flat.height = back.height;
    const cx = flat.getContext('2d');
    cx.drawImage(back, 0, 0);
    cx.drawImage(front, 0, 0);
    const url = flat.toDataURL('image/png');
    await fetch(`/__shot?name=${encodeURIComponent(name)}`, { method: 'POST', body: url });
    return `${flat.width}x${flat.height} @ t=${t.toFixed(2)}`;
  };
  window.__finale = { fin, state, section };

  return { fin, section };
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
[Use the reproduction skill](../skills/fx-6a349bace2ec/SKILL.md).
