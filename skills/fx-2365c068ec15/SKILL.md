---
name: fx-2365c068ec15
description: "Recreate behind · start from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# behind · start

Use the [implementation guide](../../documentation/fx-2365c068ec15.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/behind.js) around lines 211–216; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- function start(){ if (!running) { running = true; raf = requestAnimationFrame(frame); } }
  function stop(){ running = false; cancelAnimationFrame(raf); }

  /* =========================================================================
     6 · SCROLL · CLICK · DRAG · POINTER  —  all of them move the scroll
     ====================================================================== */

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-2365c068ec15/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
