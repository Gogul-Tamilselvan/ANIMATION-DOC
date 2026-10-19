---
name: fx-7592d5cb92e8
description: "Recreate Sundrift keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Sundrift keyframe effect

Use the [implementation guide](../../documentation/fx-7592d5cb92e8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/sunrise.css) around lines 299–302; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes sunDrift {
  from { transform: translate3d(0, 0, 0) scale(.8);              opacity: .12; }
  to   { transform: translate3d(var(--dx), var(--dy), 0) scale(1.15); opacity: 1; }
}
- .sun-dust {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: var(--w);
  height: var(--w);
  border-radius: 50%;
  background: radial-gradient(closest-side,
    rgba(255, 238, 206, .95), rgba(240, 185, 104, .30) 56%, transparent 100%);
  opacity: var(--op);
  filter: blur(var(--soft));
  will-change: transform, opacity;
  animation: sunDrift var(--dur) ease-in-out var(--delay) infinite alternate;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-7592d5cb92e8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
