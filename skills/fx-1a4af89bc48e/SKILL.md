---
name: fx-1a4af89bc48e
description: "Recreate .looks.is lit .looks scene, .looks.is lit .looks wall, .looks.is lit .looks rail, .looks.is lit .looks rule, .looks.is lit .looks  visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .looks.is lit .looks scene, .looks.is lit .looks wall, .looks.is lit .looks rail, .looks.is lit .looks rule, .looks.is lit .looks  visual treatment

Use the [implementation guide](../../documentation/fx-1a4af89bc48e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/looks.css) around lines 155–160; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.looks.is-lit .looks__scene,
.looks.is-lit .looks__wall,
.looks.is-lit .looks__rail,
.looks.is-lit .looks__rule,
.looks.is-lit .looks__dots`.

- opacity:1;
- transform:none;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-1a4af89bc48e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
