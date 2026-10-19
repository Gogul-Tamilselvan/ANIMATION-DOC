---
name: fx-d974f4c50032
description: "Recreate Breathe keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Breathe keyframe effect

Use the [implementation guide](../../documentation/fx-d974f4c50032.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 157–160; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes breathe {
  from { transform: scale(1)     translate3d(0, 0, 0); }
  to   { transform: scale(1.035) translate3d(0, -.6%, 0); }
}
- /* Very slow atmospheric breathing — a couple of percent, no more. */
.is-settled .hero__video { animation: breathe 34s ease-in-out infinite alternate; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d974f4c50032/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
