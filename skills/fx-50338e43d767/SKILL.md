---
name: fx-50338e43d767
description: "Recreate .sh dd visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sh dd visual treatment

Use the [implementation guide](../../documentation/fx-50338e43d767.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/shop.css) around lines 60–69; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.sh-dd`.

- transform: translate(-50%, 8px);
- opacity: 0;
- transition: opacity 0.3s var(--ease), transform 0.34s var(--ease-io), visibility 0.3s;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-50338e43d767/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
