---
name: fx-451289533405
description: "Recreate #story Ed visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# #story Ed visual treatment

Use the [implementation guide](../../documentation/fx-451289533405.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 1736–1747; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `#storyEd`.

- radial-gradient(50% 60% at 86% 20%, rgba(190, 160, 90, 0.07), transparent 60%),
- linear-gradient(172deg, #1d3021 0%, var(--g-story) 60%, #132118 100%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-451289533405/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
