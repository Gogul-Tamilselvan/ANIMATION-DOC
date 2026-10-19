---
name: fx-c36e16ef1e04
description: "Recreate hero · on Move from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# hero · on Move

Use the [implementation guide](../../documentation/fx-c36e16ef1e04.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/hero.js) around lines 195–200; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- function onMove(e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width  - 0.5) * -2; // -1 … 1
      ty = ((e.clientY - r.top)  / r.height - 0.5) * -2;
      if (idle) { idle = false; raf = requestAnimationFrame(tick); }
    }

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-c36e16ef1e04/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
