---
name: fx-755a4a5fdd1c
description: "Recreate fin · rewind from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# fin · rewind

Use the [implementation guide](../../documentation/fx-755a4a5fdd1c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/fin.js) around lines 180–193; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- function rewind(to, dur) {
    if (reduce) { scrollTo(0, to); return; }
    var from = scrollY, t0 = performance.now(), my2 = ++animId;
    (function tick(now) {
      if (my2 !== animId) return;
      var t = clamp((now - t0) / dur, 0, 1);
      var e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      scrollTo(0, from + (to - from) * e);
      if (t < 1) requestAnimationFrame(tick);
    })(t0);
  }
  addEventListener('wheel', function(){ animId++; }, { passive: true });
  addEventListener('touchmove', function(){ animId++; }, { passive: true });

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-755a4a5fdd1c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
