---
name: fx-f0344d478209
description: "Recreate .f sw visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .f sw visual treatment

Use the [implementation guide](../../documentation/fx-f0344d478209.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/shop.css) around lines 252–258; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.f-sw`.

- box-shadow: 0 0 0 0 rgba(184, 154, 98, 0);
- transition: box-shadow 0.3s var(--ease), transform 0.3s var(--ease);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-f0344d478209/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
