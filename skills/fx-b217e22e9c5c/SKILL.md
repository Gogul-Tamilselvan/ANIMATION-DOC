---
name: fx-b217e22e9c5c
description: "Recreate .ab-detail.is-open .ab-view.is-active .ab-view-copy  *:nth-child(3) interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ab-detail.is-open .ab-view.is-active .ab-view-copy > *:nth-child(3) interaction

Use the [implementation guide](../../documentation/fx-b217e22e9c5c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 1644–1645; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.ab-detail.is-open .ab-view.is-active .ab-view-copy > *:nth-child(3)`.

- .ab-detail.is-open .ab-view.is-active .ab-view-copy > *:nth-child(3) { transition-delay: 0.3s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-b217e22e9c5c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
