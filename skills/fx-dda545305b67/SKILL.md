---
name: fx-dda545305b67
description: "Recreate .intro greeting i,.pearl visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .intro greeting i,.pearl visual treatment

Use the [implementation guide](../../documentation/fx-dda545305b67.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.css) around lines 21–22; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.intro-greeting i,.pearl`.

- background:radial-gradient(circle at 35% 30%,#fff 0,var(--pearl) 42%,#bba98d 100%);
- box-shadow:0 0 6px #efe7d899;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-dda545305b67/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
