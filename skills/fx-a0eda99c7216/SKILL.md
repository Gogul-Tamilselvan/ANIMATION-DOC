---
name: fx-a0eda99c7216
description: "Recreate .gjmc display reflection visual treatment from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjmc display reflection visual treatment

Use the [implementation guide](../../documentation/fx-a0eda99c7216.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/men-chains.css) around lines 227–240; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.gjmc-display__reflection`.

- transform: translateY(70%) scaleY(-0.7)
- transform-origin: 50% 0
- opacity: 0.55
- filter: saturate(1.2) contrast(1.06)
- mask-image: linear-gradient(to top, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.74) 26%, rgba(0, 0, 0, 0.5) 58%, rgba(0, 0, 0, 0.2) 82%, rgba(0, 0, 0, 0) 96%)
- mask-image: linear-gradient(to top, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.74) 26%, rgba(0, 0, 0, 0.5) 58%, rgba(0, 0, 0, 0.2) 82%, rgba(0, 0, 0, 0) 96%)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-a0eda99c7216/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
