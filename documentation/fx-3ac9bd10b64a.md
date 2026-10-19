# Interactive photograph tap wave

ID: fx-3ac9bd10b64a

## Visual preview
[Open the original live scene](/p/a-small-idea-main/). Trigger: User click, tap, or press. Target: #story. Status: target animation API observed.

## Description
Tap triggers the active Life renderer ripple and throws photo-specific petals, seeds or sparks; active neighboring film frames alone keep rendering.

Record type: motion / transition. Category: Canvas & particles / Atmosphere & particles.

## Original source and attribution
[a-small-idea-main/invitation.html:1607](../source-references/a-small-idea-main/invitation.html) (through line 1640). Original project metadata and licensing files are retained in source-references/a-small-idea-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, WebGL, Canvas 2D, GLSL, Lenis, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/a-small-idea-main/ on the library server. To reuse the exact scene in another site, copy public/projects/a-small-idea-main, source-references/a-small-idea-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Tap triggers the active Life renderer ripple and throws photo-specific petals, seeds or sparks; active neighboring film frames alone keep rendering.
2. const L = state.afterOn ? PE.life : FRAMES[curIdx].plate.life;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/canvas-particles/fx-3ac9bd10b64a/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/canvas-particles/fx-3ac9bd10b64a/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  // a tap sends a ripple through the picture and throws a handful of petals, seeds or sparks
  $('#story').addEventListener('pointerdown', (e) => {
    if (RM || !field.done || e.target.closest('button, a')) return;
    const L = state.afterOn ? PE.life : FRAMES[curIdx].plate.life;
    if (!L || !L.awake) return;
    const r = L.win.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) return;
    L.tap(x, y);
  });

  /* Frame loop ------------------------------------------------------------- */
  gsap.ticker.add((time, dtMs) => {
    const dt = Math.min(dtMs / 1000, 0.05);
    M.x = damp(M.x, M.tx, 3, dt); M.y = damp(M.y, M.ty, 3, dt);
    V = damp(V, Math.abs(lenis.velocity || 0), 6, dt);
    WIND = damp(WIND, Math.min(V * 0.03, 1.4), 3, dt);
    updateHold(dt);
    if (field.live && field.intro > 0) drawField(dt, time);
    for (const p of plates) if (p.live) tickPlate(p);
    for (const L of LIVES) if (L.awake && L.p.live) L.frame(dt, time);
    if (FRAMES[0].plate.live) updateBF(dt, time);
    for (const p of parEls) {
      const t = `translate3d(${(M.x * p.k).toFixed(2)}px,${(M.y * p.k * 0.6).toFixed(2)}px,0)`;
      if (t !== p.last) { p.el.style.transform = t; p.last = t; }
    }
    if (MOTION) {
      cur.rx = damp(cur.rx, M.px, 12, dt); cur.ry = damp(cur.ry, M.py, 12, dt);
      cur.dot.style.transform = `translate3d(${M.px}px,${M.py}px,0)`;
      cur.ring.style.transform = `translate3d(${cur.rx.toFixed(1)}px,${cur.ry.toFixed(1)}px,0)`;
    }
  });

  /* Resize ----------------------------------------------------------------- */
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
[Use the reproduction skill](../skills/fx-3ac9bd10b64a/SKILL.md).
