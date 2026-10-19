---
name: fx-60f0c41adeb4
description: "Recreate .wk-view:hover interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .wk-view:hover interaction

Use the [implementation guide](../../documentation/fx-60f0c41adeb4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 2126–2132; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.wk-view:hover`.

- .wk-view:hover { background-color: rgba(232, 40, 30, 0.16);
  box-shadow: 0 8px 30px -10px var(--wa);
  transform: translateY(-1px); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-60f0c41adeb4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
