# Closing scene with staggered typography, magnetic links, and cinematic rewind · apply

ID: fx-cde66cc7f02e

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Closing scene with staggered typography, magnetic links, and cinematic rewind. fin · apply. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: Pointer & physics / Button and cursor effects.

## Original source and attribution
[GIRL-main/fin.js:55](../source-references/GIRL-main/fin.js) (through line 86). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. s.setProperty('--e-atmo', v[0]);
2. s.setProperty('--e-mark', v[1]);
3. s.setProperty('--e-copy', v[2]);
4. s.setProperty('--e-soc',  v[3]);
5. s.setProperty('--e-base', v[4]);
6. navLinks[i].style.setProperty('--lk', lk);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-cde66cc7f02e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-cde66cc7f02e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function apply() {
    var s = section.style;
    var vars =
      (smooth(BEATS.atmo[0], BEATS.atmo[1], p)).toFixed(3) + '|' +
      (smooth(BEATS.mark[0], BEATS.mark[1], p)).toFixed(3) + '|' +
      (smooth(BEATS.copy[0], BEATS.copy[1], p)).toFixed(3) + '|' +
      (smooth(BEATS.soc[0],  BEATS.soc[1],  p)).toFixed(3) + '|' +
      (smooth(BEATS.base[0], BEATS.base[1], p)).toFixed(3);
    if (vars !== lastVars) {
      lastVars = vars;
      var v = vars.split('|');
      s.setProperty('--e-atmo', v[0]);
      s.setProperty('--e-mark', v[1]);
      s.setProperty('--e-copy', v[2]);
      s.setProperty('--e-soc',  v[3]);
      s.setProperty('--e-base', v[4]);
    }
    /* navigation: one link at a time inside its window */
    var w0 = BEATS.nav[0], span = (BEATS.nav[1] - BEATS.nav[0]);
    for (var i = 0; i < navLinks.length; i++) {
      var a = w0 + (span * 0.5) * (i / Math.max(1, navLinks.length - 1));
      var lk = smooth(a, a + span * 0.5, p).toFixed(3);
      if (navLinks[i].dataset.lk !== lk) {
        navLinks[i].dataset.lk = lk;
        navLinks[i].style.setProperty('--lk', lk);
      }
    }
  }

  /* =========================================================================
     LOOP — timeline glide + parallax + magnetics, then stop dead
     ====================================================================== */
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
[Use the reproduction skill](../skills/fx-cde66cc7f02e/SKILL.md).
