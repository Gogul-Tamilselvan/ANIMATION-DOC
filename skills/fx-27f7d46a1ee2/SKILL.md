---
name: fx-27f7d46a1ee2
description: "Recreate looks · start from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# looks · start

Use the [implementation guide](../../documentation/fx-27f7d46a1ee2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/looks.js) around lines 250–255; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- function start(){ if (!running) { running = true; raf = requestAnimationFrame(frame); } }
  function stop(){ running = false; cancelAnimationFrame(raf); }

  /* =========================================================================
     6 · SCROLL + POINTER
     ====================================================================== */

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-27f7d46a1ee2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
