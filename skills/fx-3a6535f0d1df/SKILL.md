---
name: fx-3a6535f0d1df
description: "Recreate Heartdrift keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Heartdrift keyframe effect

Use the [implementation guide](../../documentation/fx-3a6535f0d1df.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/memory.css) around lines 337–340; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes heartDrift {
  from { transform: translate3d(0, 0, 0) scale(.9); }
  to   { transform: translate3d(2.4vw, -9vh, 0) scale(1.08); }
}
- /* ---------- the heart ----------
   §10: one, tiny, inside the dust, gone before you are sure. It is a
   light, not a symbol — no outline, no fill, just a warm shape that
   drifts up and out. */

.heart {
  position: absolute;
  left: 76%;
  top: 30%;
  width: 20px;
  height: 18px;
  opacity: var(--mo);
  will-change: transform;
  animation: heartDrift 9s ease-in-out infinite alternate;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-3a6535f0d1df/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
