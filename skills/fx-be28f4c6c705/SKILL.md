---
name: fx-be28f4c6c705
description: "Recreate .cue progress mapping from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cue progress mapping

Use the [implementation guide](../../documentation/fx-be28f4c6c705.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/CinematicText.module.css) around lines 16–36; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.cue`.

- opacity: var(--v)
- transform: translate3d(
    calc(var(--mx, 0) * -5px),
    calc(var(--d) * (var(--v) - 1) * 26px + var(--my, 0) * -3px),
    0
  )
- filter: blur(calc((1 - var(--v)) * 12px))

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-be28f4c6c705/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
