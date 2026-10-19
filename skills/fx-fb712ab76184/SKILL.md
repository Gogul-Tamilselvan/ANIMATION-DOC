---
name: fx-fb712ab76184
description: "Recreate .flare core visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .flare core visual treatment

Use the [implementation guide](../../documentation/fx-fb712ab76184.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 87–96; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.flare-core`.

- transform: translate(-50%, -50%) scale(0.4);
- background: radial-gradient(circle, #fff8e2 0%, #f4d98d 38%, rgba(244, 217, 141, 0) 72%);
- box-shadow:

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-fb712ab76184/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
