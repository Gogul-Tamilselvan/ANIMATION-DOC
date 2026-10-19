---
name: fx-c1b4eeef4173
description: "Recreate .ingredient particle visual treatment from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ingredient particle visual treatment

Use the [implementation guide](../../documentation/fx-c1b4eeef4173.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/globals.css) around lines 292–295; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.ingredient-particle`.

- transform:translate(calc(var(--x) * var(--spread) + var(--px) * var(--depth) * 36px),calc(var(--y) * var(--spread) + var(--py) * var(--depth) * 36px)) rotate(var(--r));
- opacity:clamp(0,calc(var(--arrival,0) * 1.8 - .25),1)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth-effects/fx-c1b4eeef4173/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
