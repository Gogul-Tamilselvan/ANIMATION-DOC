---
name: fx-4521ca7f67e2
description: "Recreate Sweep Pass keyframe effect from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Sweep Pass keyframe effect

Use the [implementation guide](../../documentation/fx-4521ca7f67e2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 665–670; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes sweep-pass {
  0%   { transform: translateX(-58%); opacity: 0; }
  18%  { opacity: 0.9; }
  80%  { opacity: 0.9; }
  100% { transform: translateX(58%); opacity: 0; }
}
- .is-ready .fx-sweep    { animation: sweep-pass var(--d-sweep) var(--ease-inout) var(--t-sweep) both; will-change: transform, opacity; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-4521ca7f67e2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
