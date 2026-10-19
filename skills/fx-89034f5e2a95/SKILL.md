---
name: fx-89034f5e2a95
description: "Recreate .gjv card photo img transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjv card photo img transition

Use the [implementation guide](../../documentation/fx-89034f5e2a95.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/store.css) around lines 211–222; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.gjv__card--photo img`.

- filter: drop-shadow(0 20px 22px rgba(95, 66, 20, 0.26)) drop-shadow(0 56px 50px rgba(60, 40, 10, 0.22))
- transform-origin: 50% 60%
- animation: gjvStoreFloat 6.5s ease-in-out infinite
- transition: transform 0.6s ease

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-89034f5e2a95/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
