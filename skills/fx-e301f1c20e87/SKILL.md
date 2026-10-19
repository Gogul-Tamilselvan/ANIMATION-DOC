---
name: fx-e301f1c20e87
description: "Recreate #grain visual treatment from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# #grain visual treatment

Use the [implementation guide](../../documentation/fx-e301f1c20e87.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/styles/main.css) around lines 1624–1633; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `#grain`.

- opacity: 0.045
- mix-blend-mode: overlay

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e301f1c20e87/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
