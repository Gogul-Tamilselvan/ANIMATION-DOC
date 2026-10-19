---
name: fx-9cb97c8ae31f
description: "Recreate story · scroll To State from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# story · scroll To State

Use the [implementation guide](../../documentation/fx-9cb97c8ae31f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/story.js) around lines 226–298; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- function scrollToState(k) {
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

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-9cb97c8ae31f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
