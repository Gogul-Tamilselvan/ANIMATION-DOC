---
name: fx-2e060f020360
description: "Recreate .scroll dot animation from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# .scroll dot animation

Use the [implementation guide](../../documentation/fx-2e060f020360.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/index.css) around lines 251–255; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.scroll-dot`.

- animation: scroll-dot 1.9s ease-in-out infinite;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-2e060f020360/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
