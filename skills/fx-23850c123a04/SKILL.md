---
name: fx-23850c123a04
description: "Recreate Flybob keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Flybob keyframe effect

Use the [implementation guide](../../documentation/fx-23850c123a04.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/memory.css) around lines 398–401; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes flyBob {
  from { transform: translate3d(0, -1.1vh, 0) rotate(-5deg); }
  to   { transform: translate3d(0,  1.4vh, 0) rotate( 6deg); }
}
- .fly__b {
  display: block;
  will-change: transform;
  animation: flyBob 3.4s ease-in-out infinite alternate;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-23850c123a04/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
