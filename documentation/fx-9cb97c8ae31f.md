# story · scroll To State

ID: fx-9cb97c8ae31f

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Four-frame row with forward-to-camera active print transitions. story · scroll To State. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[GIRL-main/story.js:226](../source-references/GIRL-main/story.js) (through line 298). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
requestAnimationFrame

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. function scrollToState(k) {
    var from = scrollY;
    var to = section.offsetTop + runLen() * clamp(k, 0, STATES - 1) / (STATES - 1);
    if (reduce) { scrollTo(0, to); return; }
    var t0 = performance.now(), dur = 620, my = ++animId;
    (function tick(now) {
      if (my !== animId) return;
      var t = clamp((now - t0) / dur, 0, 1);
      scrollTo(0, from + (to - from) * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    })(t0);
  }
  addEventListener('wheel', function(){ animId++; }, { passive: true });
  addEventListener('touchmove', function(){ animId++; }, { passive: true });

  section.addEventListener('

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-9cb97c8ae31f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-9cb97c8ae31f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function scrollToState(k) {
    var from = scrollY;
    var to = section.offsetTop + runLen() * clamp(k, 0, STATES - 1) / (STATES - 1);
    if (reduce) { scrollTo(0, to); return; }
    var t0 = performance.now(), dur = 620, my = ++animId;
    (function tick(now) {
      if (my !== animId) return;
      var t = clamp((now - t0) / dur, 0, 1);
      scrollTo(0, from + (to - from) * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    })(t0);
  }
  addEventListener('wheel', function(){ animId++; }, { passive: true });
  addEventListener('touchmove', function(){ animId++; }, { passive: true });

  section.addEventListener('click', function (e) {
    var el = e.target.closest('.sfp');
    if (el) {
      var i = Number(el.dataset.index || 0);
      if (i !== Math.round(p)) scrollToState(i);
      section.dispatchEvent(new CustomEvent('enigma:scene', {
        bubbles: true, detail: { index: i }
      }));
      return;
    }
    if (e.target.closest('.story__go')) scrollToState(Math.round(p) + 1);
  });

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

  section.addEventListener('pointerover', function (e) {
    if (e.target.closest('.sfp')) section.classList.add('is-hovering');
  });
  section.addEventListener('pointerout', function (e) {
    if (!e.relatedTarget || !e.relatedTarget.closest('.sfp'))
      section.classList.remove('is-hovering');
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else if (visible) start();
  });

  var rt;
  addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      readUnit();
      for (var i = 0; i < panels.length; i++) panels[i].lastKey = '';
      onScroll(); paint();
    }, 200);
  });

  /* =========================================================================
     8 · GO  —  frame 01 forward, still until the visitor scrolls
     ====================================================================== */
  readUnit();
  onScroll();
  p = pT;
  activeIdx = -1;               /* force the first caption fill */
  paint();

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
[Use the reproduction skill](../skills/fx-9cb97c8ae31f/SKILL.md).
