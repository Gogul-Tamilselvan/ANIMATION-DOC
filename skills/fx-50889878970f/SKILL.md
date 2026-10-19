---
name: fx-50889878970f
description: "Recreate .charminar path visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .charminar path visual treatment

Use the [implementation guide](../../documentation/fx-50889878970f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.css) around lines 116–117; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.charminar path`.

- stroke:currentColor;
- stroke-width:1.6;
- stroke-linecap:round;
- stroke-linejoin:round;
- stroke-dasharray:1;
- stroke-dashoffset:1;
- transition:stroke-dashoffset 3.4s var(--ease-out) .2s

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-50889878970f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
