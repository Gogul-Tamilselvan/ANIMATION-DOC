---
name: fx-4284edc5b965
description: "Recreate .chrono.is portrait .yr transition from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .chrono.is portrait .yr transition

Use the [implementation guide](../../documentation/fx-4284edc5b965.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/chrono.css) around lines 310–319; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.chrono.is-portrait .yr`.

- transform:
    translate(-50%, -50%)
    translateY(calc((1 - var(--near, 0)) * 22px))
    scale(calc(.94 + .06 * var(--near, 0)))
- opacity: calc(var(--in, 0) * max(0, var(--near, 0) * 3 - 2))
- transition: opacity .45s ease, transform .55s var(--ease-out)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-4284edc5b965/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
