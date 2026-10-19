---
name: fx-f370f6090a69
description: "Recreate .wk-detail-close:hover interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .wk-detail-close:hover interaction

Use the [implementation guide](../../documentation/fx-f370f6090a69.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 2298–2300; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.wk-detail-close:hover`.

- .wk-detail-close:hover { transform: rotate(90deg) scale(1.06); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-f370f6090a69/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
