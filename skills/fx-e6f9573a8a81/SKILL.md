---
name: fx-e6f9573a8a81
description: "Recreate .behind.is lit .behind scene, .behind.is lit .behind wall, .behind.is lit .behind rail, .behind.is lit .behind foot visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .behind.is lit .behind scene, .behind.is lit .behind wall, .behind.is lit .behind rail, .behind.is lit .behind foot visual treatment

Use the [implementation guide](../../documentation/fx-e6f9573a8a81.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/behind.css) around lines 137–141; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.behind.is-lit .behind__scene,
.behind.is-lit .behind__wall,
.behind.is-lit .behind__rail,
.behind.is-lit .behind__foot`.

- opacity:1;
- transform:none;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e6f9573a8a81/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
