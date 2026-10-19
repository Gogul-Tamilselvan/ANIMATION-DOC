---
name: fx-a11518c7f23b
description: "Recreate .storm flash visual treatment from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# .storm flash visual treatment

Use the [implementation guide](../../documentation/fx-a11518c7f23b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/app/globals.css) around lines 1254–1264; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.storm-flash`.

- transform: translate(-50%, -50%)
- filter: blur(20px)
- mix-blend-mode: screen
- opacity: 0

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-a11518c7f23b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
