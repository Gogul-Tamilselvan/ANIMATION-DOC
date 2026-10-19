---
name: fx-8687b400f10e
description: "Recreate Portrait In keyframe effect from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Portrait In keyframe effect

Use the [implementation guide](../../documentation/fx-8687b400f10e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 654–658; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes portrait-in {
  from { opacity: 0; transform: scale(1.07); filter: blur(16px) brightness(0.6) saturate(0.9); }
  55%  { opacity: 1; }
  to   { opacity: 1; transform: scale(1); filter: blur(0) brightness(1) saturate(1); }
}
- .is-ready .fx-portrait { animation: portrait-in var(--d-portrait) var(--ease-cine) var(--t-portrait) both; will-change: transform, opacity, filter; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-8687b400f10e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
