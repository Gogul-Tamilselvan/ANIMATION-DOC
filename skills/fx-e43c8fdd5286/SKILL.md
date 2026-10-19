---
name: fx-e43c8fdd5286
description: "Recreate .gjrv canvas transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjrv canvas transition

Use the [implementation guide](../../documentation/fx-e43c8fdd5286.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/reviews.css) around lines 317–325; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.gjrv__canvas`.

- @media (max-width: 1023px)
- scroll-snap-type: x proximity
- mask-image: linear-gradient(to right, transparent 0, #000 3%, #000 97%, transparent 100%)
- mask-image: linear-gradient(to right, transparent 0, #000 3%, #000 97%, transparent 100%)

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (max-width: 1023px)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e43c8fdd5286/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
