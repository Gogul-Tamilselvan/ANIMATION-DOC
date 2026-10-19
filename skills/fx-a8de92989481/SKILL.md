---
name: fx-a8de92989481
description: "Recreate shaft breathe keyframes from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# shaft breathe keyframes

Use the [implementation guide](../../documentation/fx-a8de92989481.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/hero.css) around lines 50–54; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `@keyframes shaft-breathe`.

- 0%, 100% { opacity: 0.55;
- transform: skewX(-9deg) translateX(0);
- 50% { opacity: 1;
- transform: skewX(-8deg) translateX(2.2vw);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-a8de92989481/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
