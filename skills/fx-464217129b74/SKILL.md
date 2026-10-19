---
name: fx-464217129b74
description: "Recreate .pop visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pop visual treatment

Use the [implementation guide](../../documentation/fx-464217129b74.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 316–329; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.pop`.

- background: linear-gradient(180deg, rgba(17, 30, 20, 0.98), rgba(12, 22, 15, 0.99));
- box-shadow: 0 24px 60px rgba(4, 10, 6, 0.55);
- opacity: 0;
- transform: translateY(-8px);
- transition: opacity 0.28s var(--ease), transform 0.28s var(--ease), visibility 0.28s;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-464217129b74/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
