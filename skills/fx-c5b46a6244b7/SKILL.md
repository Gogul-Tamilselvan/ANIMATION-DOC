---
name: fx-c5b46a6244b7
description: "Recreate .intro dancer img transition from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .intro dancer img transition

Use the [implementation guide](../../documentation/fx-c5b46a6244b7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/live.css) around lines 47–47; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.intro-dancer img`.

- transform-origin:50% 100%
- animation:dancer-sway 3.4s ease-in-out infinite alternate
- filter:drop-shadow(0 18px 26px #3a1d0a45)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-c5b46a6244b7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
