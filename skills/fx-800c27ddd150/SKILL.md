---
name: fx-800c27ddd150
description: "Recreate #gw wall visual treatment from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# #gw wall visual treatment

Use the [implementation guide](../../documentation/fx-800c27ddd150.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/styles/main.css) around lines 925–936; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `#gw-wall`.

- mask-image: linear-gradient(180deg, transparent 0%, #000 24%, #000 86%, transparent 100%)
- mask-image: linear-gradient(180deg, transparent 0%, #000 24%, #000 86%, transparent 100%)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-800c27ddd150/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
