---
name: fx-6d7f366c7908
description: "Recreate .gj display reflection visual treatment from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gj display reflection visual treatment

Use the [implementation guide](../../documentation/fx-6d7f366c7908.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/stage.css) around lines 450–463; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.gj-display__reflection`.

- transform: translateY(74%) scaleY(-0.74)
- transform-origin: 50% 0
- opacity: 0.62
- filter: saturate(1.25) contrast(1.08)
- mask-image: linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.8) 25%, rgba(0, 0, 0, 0.62) 62%, rgba(0, 0, 0, 0.28) 84%, rgba(0, 0, 0, 0) 96%)
- mask-image: linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.8) 25%, rgba(0, 0, 0, 0.62) 62%, rgba(0, 0, 0, 0.28) 84%, rgba(0, 0, 0, 0) 96%)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-6d7f366c7908/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
