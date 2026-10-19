---
name: fx-8aa2bf0b0b8e
description: "Recreate .tile3d progress mapping from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# .tile3d progress mapping

Use the [implementation guide](../../documentation/fx-8aa2bf0b0b8e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Work.module.css) around lines 151–158; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.tile3d`.

- transform: translate3d(calc(var(--enter) * 70vw), 0, calc(var(--tz) - var(--enter) * 520px)) rotateY(calc(var(--ry) - var(--enter) * 42deg))
- transform-origin: 50% 50%

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-8aa2bf0b0b8e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
