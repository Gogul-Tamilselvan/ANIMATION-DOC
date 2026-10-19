---
name: fx-e57f4375d08e
description: "Recreate .behind scene visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .behind scene visual treatment

Use the [implementation guide](../../documentation/fx-e57f4375d08e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/behind.css) around lines 125–137; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.behind__scene`.

- perspective:calc(1500 * var(--bu));
- perspective-origin:calc(50.7% + var(--px,0%)) calc(45.8% + var(--py,0%));
- opacity:0;
- transition:opacity .65s ease;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-e57f4375d08e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
