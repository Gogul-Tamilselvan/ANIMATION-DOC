---
name: fx-9e4f3e6a607e
description: "Recreate .ab-detail.is-open interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ab-detail.is-open interaction

Use the [implementation guide](../../documentation/fx-9e4f3e6a607e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 1522–1529; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.ab-detail.is-open`.

- .ab-detail.is-open { visibility: visible;
  opacity: 1;
  transform: scale(1);
  transition: transform 0.65s var(--ease-cine), opacity 0.45s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-9e4f3e6a607e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
