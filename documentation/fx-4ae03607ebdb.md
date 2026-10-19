# Closing scene with staggered typography, magnetic links, and cinematic rewind · frame

ID: fx-4ae03607ebdb

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Closing scene with staggered typography, magnetic links, and cinematic rewind. fin · frame. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Pointer & physics / Button and cursor effects.

## Original source and attribution
[GIRL-main/fin.js:87](../source-references/GIRL-main/fin.js) (through line 129). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
requestAnimationFrame

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. s.setProperty('--pxa', (px * 2).toFixed(2));
2. s.setProperty('--pya', (py * 1.4).toFixed(2));
3. s.setProperty('--pxm', (px * 5).toFixed(2));
4. s.setProperty('--pym', (py * 3).toFixed(2));
5. s.setProperty('--pxf', (px * 7).toFixed(2));
6. s.setProperty('--pyf', (py * 5).toFixed(2));
7. m.el.style.setProperty('--mgx', m.x.toFixed(2));
8. m.el.style.setProperty('--mgy', m.y.toFixed(2));

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-4ae03607ebdb/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-4ae03607ebdb/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function frame() {
    if (!running) return;
    var busy = false;

    pT = scrollP();               /* re-read: scroll events can be throttled */
    p += (pT - p) * (reduce ? 1 : GLIDE);
    if (Math.abs(pT - p) < 0.0006) p = pT; else busy = true;
    apply();

    px += (tx - px) * 0.07;
    py += (ty - py) * 0.07;
    if (Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002) busy = true;
    var s = section.style;
    s.setProperty('--pxa', (px * 2).toFixed(2));
    s.setProperty('--pya', (py * 1.4).toFixed(2));
    s.setProperty('--pxm', (px * 5).toFixed(2));
    s.setProperty('--pym', (py * 3).toFixed(2));
    s.setProperty('--pxf', (px * 7).toFixed(2));
    s.setProperty('--pyf', (py * 5).toFixed(2));

    /* magnetics: lean toward a near cursor, settle back otherwise */
    for (var i = 0; i < magnets.length; i++) {
      var m = magnets[i];
      var r = m.el.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = mx - cx, dy = my - cy;
      var d = Math.hypot(dx, dy);
      var k = reduce ? 0 : Math.max(0, 1 - d / MAG_R);
      m.tx = dx * k * (MAG_MAX / MAG_R) * 2.2;
      m.ty = dy * k * (MAG_MAX / MAG_R) * 2.2;
      m.tx = clamp(m.tx, -MAG_MAX, MAG_MAX);
      m.ty = clamp(m.ty, -MAG_MAX, MAG_MAX);
      m.x += (m.tx - m.x) * 0.16;
      m.y += (m.ty - m.y) * 0.16;
      if (Math.abs(m.tx - m.x) > 0.05 || Math.abs(m.x) > 0.05 ||
          Math.abs(m.ty - m.y) > 0.05 || Math.abs(m.y) > 0.05) busy = true;
      m.el.style.setProperty('--mgx', m.x.toFixed(2));
      m.el.style.setProperty('--mgy', m.y.toFixed(2));
    }

    if (!busy) { running = false; return; }
    raf = requestAnimationFrame(frame);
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
[Use the reproduction skill](../skills/fx-4ae03607ebdb/SKILL.md).
