---
name: fx-63b748124231
description: "Recreate hero · on Leave from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# hero · on Leave

Use the [implementation guide](../../documentation/fx-63b748124231.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/hero.js) around lines 201–204; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- function onLeave() {
      tx = 0; ty = 0;
      if (idle) { idle = false; raf = requestAnimationFrame(tick); }
    }

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-63b748124231/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
