---
name: fx-14ee1c000302
description: "Recreate Cuefall keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Cuefall keyframe effect

Use the [implementation guide](../../documentation/fx-14ee1c000302.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 1175–1178; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes cueFall {
  0%, 100% { transform: translateY(-2px); opacity: .55; }
  45%      { transform: translateY(3px);  opacity: 1; }
}
- .foot__arrow {
  width: clamp(11px, .85vw, 15px);
  height: auto;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  animation: cueFall 2.9s cubic-bezier(.5, 0, .5, 1) infinite;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-14ee1c000302/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
