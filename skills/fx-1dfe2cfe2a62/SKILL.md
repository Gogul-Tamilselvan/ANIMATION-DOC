---
name: fx-1dfe2cfe2a62
description: "Recreate .mega sheet visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mega sheet visual treatment

Use the [implementation guide](../../documentation/fx-1dfe2cfe2a62.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 2302–2308; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.mega-sheet`.

- background: linear-gradient(180deg, #F7F1E6 0%, var(--mn-ivory) 52%, var(--mn-ivory-lo) 100%);
- box-shadow: 0 26px 60px rgba(45, 34, 20, 0.22);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-1dfe2cfe2a62/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
