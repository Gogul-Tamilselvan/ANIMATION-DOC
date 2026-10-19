---
name: fx-b4c38e546e5b
description: "Recreate Theme Pulse keyframe effect from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Theme Pulse keyframe effect

Use the [implementation guide](../../documentation/fx-b4c38e546e5b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 446–451; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes theme-pulse {
  40% {
    box-shadow: 0 0 28px -2px rgba(255, 92, 31, 0.55);
    border-color: rgba(255, 150, 90, 0.8);
  }
}
- .theme-btn.is-pulse { animation: theme-pulse 0.6s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-b4c38e546e5b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
