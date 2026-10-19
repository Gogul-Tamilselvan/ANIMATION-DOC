---
name: fx-9be163eae4b5
description: "Recreate Dustdrift keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Dustdrift keyframe effect

Use the [implementation guide](../../documentation/fx-9be163eae4b5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/memory.css) around lines 269–272; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes dustDrift {
  from { transform: translate3d(0, 0, 0) scale(.86);          opacity: .18; }
  to   { transform: translate3d(var(--dx), var(--dy), 0) scale(1.1); opacity: 1; }
}
- /* ---------- dust ----------
   Warm motes in the lamp light. Small, few, and never sparkling. */

.dust {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: var(--w);
  height: var(--w);
  border-radius: 50%;
  background: radial-gradient(closest-side,
    rgba(255, 232, 178, .95), rgba(254, 209, 101, .34) 58%, transparent 100%);
  opacity: var(--op);
  filter: blur(var(--soft));
  will-change: transform, opacity;
  animation: dustDrift var(--dur) ease-in-out var(--delay) infinite alternate;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-9be163eae4b5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
