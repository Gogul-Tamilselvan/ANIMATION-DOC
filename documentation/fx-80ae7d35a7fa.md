# looks · on Scroll

ID: fx-80ae7d35a7fa

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Tilted designer orbit with threshold-driven panel and mood reveals. looks · on Scroll. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[GIRL-main/looks.js:256](../source-references/GIRL-main/looks.js) (through line 306). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. if (rule) rule.style.setProperty('--pip', '30%');

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-80ae7d35a7fa/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-80ae7d35a7fa/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function onScroll() {
    var r = section.getBoundingClientRect(), vh = innerHeight || 1;
    var shown = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    visible = shown > 0;
    if (!lit && shown / vh > 0.3) { lit = true; section.classList.add('is-lit'); }
    apply();
    if (visible) start(); else stop();
  }
  addEventListener('scroll', onScroll, { passive: true });
  if (window.IntersectionObserver) {
    new IntersectionObserver(onScroll, { threshold: [0, .25, .5, .75, 1] })
      .observe(section);
  }

  section.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var r = section.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width  - 0.5) * -2;
    ty = ((e.clientY - r.top)  / r.height - 0.5) * -2;
    if (visible) start();
  }, { passive: true });
  section.addEventListener('pointerleave', function () {
    tx = ty = 0;
    if (visible) start();
  }, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else if (visible) start();
  });

  var rt;
  addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { readUnit(); apply(); paint(); onScroll(); }, 200);
  });

  /* =========================================================================
     7 · GO  —  assembled and still until the visitor scrolls
     ====================================================================== */
  readUnit();
  section.dataset.active = '0';
  panelEls[0].classList.add('is-in');
  lookEls[0].classList.add('is-front');
  if (rule) rule.style.setProperty('--pip', '30%');
  apply();
  spin = spinT;                 /* no opening ring-lurch */
  paint();
  onScroll();

})();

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
[Use the reproduction skill](../skills/fx-80ae7d35a7fa/SKILL.md).
