---
name: fx-3d5b0d9f1d53
description: "Recreate Notif Out keyframe effect from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Notif Out keyframe effect

Use the [implementation guide](../../documentation/fx-3d5b0d9f1d53.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 730–732; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes notif-out {
  to { opacity: 0; transform: translate(-50%, 10px) scale(0.965); filter: blur(4px); }
}
- /* dismissal (kept after the settled rules so it wins the cascade) */
.notification.is-dismissed {
  animation: notif-out 0.45s var(--ease-soft) forwards;
  pointer-events: none;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-3d5b0d9f1d53/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
