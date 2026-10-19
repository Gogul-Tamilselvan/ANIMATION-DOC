---
name: fx-174b68e49489
description: "Recreate .theme-btn:hover interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .theme-btn:hover interaction

Use the [implementation guide](../../documentation/fx-174b68e49489.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 433–439; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.theme-btn:hover`.

- .theme-btn:hover { border-color: rgba(255, 150, 90, 0.5);
  color: #fff;
  box-shadow: 0 0 22px -4px rgba(255, 92, 31, 0.4); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-174b68e49489/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
