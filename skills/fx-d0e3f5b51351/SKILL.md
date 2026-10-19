---
name: fx-d0e3f5b51351
description: "Recreate .yr transition from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .yr transition

Use the [implementation guide](../../documentation/fx-d0e3f5b51351.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/chrono.css) around lines 186–212; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.yr`.

- transform:
    translate(-50%, -30%)
    translateZ(calc(var(--near, 0) * 46px))
    translateY(calc((1 - var(--in, 0)) * 26px))
    rotate(var(--tilt, 0deg))
    scale(calc(.94 + .06 * var(--near, 0)))
- opacity: var(--in, 0)
- transition: filter .45s ease

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d0e3f5b51351/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
