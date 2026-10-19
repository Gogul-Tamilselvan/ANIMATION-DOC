---
name: fx-9794b92964a1
description: "Recreate .behind wall visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .behind wall visual treatment

Use the [implementation guide](../../documentation/fx-9794b92964a1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/behind.css) around lines 45–59; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.behind__wall`.

- radial-gradient(46% 48% at 52% 44%, #0b0a0b 0%, #060506 46%, #000 78%),
- radial-gradient(30% 34% at 58% 46%, rgba(120,6,14,.10) 0%, rgba(0,0,0,0) 72%);
- opacity:0;
- transition:opacity .6s ease;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-9794b92964a1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
