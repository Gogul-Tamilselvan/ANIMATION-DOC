---
name: fx-b04e9397acc2
description: "Recreate Veil Out keyframe effect from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Veil Out keyframe effect

Use the [implementation guide](../../documentation/fx-b04e9397acc2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 660–663; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes veil-out {
  from { opacity: 0.92; }
  to   { opacity: 0; }
}
- .is-ready .fx-veil     { animation: veil-out var(--d-veil) var(--ease-soft) var(--t-veil) both; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-b04e9397acc2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
