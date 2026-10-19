# space · depth, straight from the 3D position

ID: fx-9b5dae7def28

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Mount, timeline, or component state. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Rotating archive volume with depth lighting and counter-rotating screens. space · depth, straight from the 3D position. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: 3D & perspective / 3D animations.

## Original source and attribution
[GIRL-main/space.js:183](../source-references/GIRL-main/space.js) (through line 232). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. var sn = Math.sin(rad), cs = Math.cos(rad);
2. /* opacity and veil compound, so each carries only part of the falloff:
3. if (qo !== p.lastO) { p.el.style.setProperty('--o', qo); p.lastO = qo; }
4. if (qv !== p.lastV) { p.veil.style.setProperty('--v', qv); p.lastV = qv; }
5. return ease((self.revealT - 0.15 - far * 0.05 - (1 - far) * 0.42) / 0.55);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-9b5dae7def28/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-9b5dae7def28/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
    /* ---- depth, straight from the 3D position ---------------------------- */
    var S_NEAR = P_UNITS / (P_UNITS - 350);      /* 1.44 */
    var S_FAR  = P_UNITS / (P_UNITS + 2850);     /* 0.29 */

    this.paint = function () {
      var rad = self.spin * Math.PI / 180;
      var sn = Math.sin(rad), cs = Math.cos(rad);
      var D  = self.axis - self.dolly;      /* both in au units */
      var bestS = -1, bestI = -1;

      for (var i = 0; i < self.panels.length; i++) {
        var p = self.panels[i];
        /* rotateY then translateZ(-D): exactly what the CSS does */
        var zc = (-p.x * sn + p.z * cs) - D;
        var s  = P_UNITS / Math.max(P_UNITS - zc, 120);

        var t = clamp((s - S_FAR) / (S_NEAR - S_FAR), 0, 1);
        /* opacity and veil compound, so each carries only part of the falloff:
           front 1.00 · near 0.67 · middle 0.46 · deep 0.20 · far 0.08        */
        var o = (0.30 + 0.70 * Math.pow(t, 0.90)) * self.reveal(i) * self.exitMul;
        var v = 0.72 * Math.pow(1 - t, 1.15);

        var qo = Math.round(o * 100) / 100, qv = Math.round(v * 100) / 100;
        if (qo !== p.lastO) { p.el.style.setProperty('--o', qo); p.lastO = qo; }
        if (qv !== p.lastV) { p.veil.style.setProperty('--v', qv); p.lastV = qv; }

        var d = s > 0.95 ? 'near' : s > 0.62 ? 'mid' : 'far';
        if (d !== p.depth) { p.el.dataset.depth = d; p.depth = d; }
        var near = s > 0.85;
        if (near !== p.near) { p.el.classList.toggle('is-near', near); p.near = near; }

        if (s > bestS) { bestS = s; bestI = i; }
      }

      if (bestI !== self.current) {
        if (self.current >= 0) self.panels[self.current].el.classList.remove('is-front');
        self.current = bestI;
        if (bestI >= 0) self.panels[bestI].el.classList.add('is-front');
      }
    };

    /* staged reveal: the deep archive first, the near screens last */
    this.reveal = function (i) {
      if (self.revealT < 0) return 0;
      if (self.revealT >= 3) return 1;
      var p = self.panels[i];
      var far = 1 - clamp((Math.hypot(p.x, p.z)) / 1600, 0, 1);   /* 1 = deep */
      return ease((self.revealT - 0.15 - far * 0.05 - (1 - far) * 0.42) / 0.55);
    };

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
[Use the reproduction skill](../skills/fx-9b5dae7def28/SKILL.md).
