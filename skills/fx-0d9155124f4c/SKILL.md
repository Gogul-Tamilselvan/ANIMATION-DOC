---
name: fx-0d9155124f4c
description: "Recreate .sh cta visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sh cta visual treatment

Use the [implementation guide](../../documentation/fx-0d9155124f4c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/shop.css) around lines 123–136; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.sh-cta`.

- text-transform: uppercase;
- transition: color 0.4s var(--ease), border-color 0.4s var(--ease), transform 0.28s var(--ease), box-shadow 0.4s var(--ease);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-0d9155124f4c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
