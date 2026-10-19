---
name: fx-06a39bfb6f8c
description: "Recreate Notif Float keyframe effect from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Notif Float keyframe effect

Use the [implementation guide](../../documentation/fx-06a39bfb6f8c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 719–722; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes notif-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-3px); }
}
- /* almost imperceptible ambient drift on the settled notification */
.is-settled .notif-card { animation: notif-float 8s var(--ease-inout) 1.5s infinite; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-06a39bfb6f8c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
