---
name: fx-d43fe89cf645
description: "Recreate Drift keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Drift keyframe effect

Use the [implementation guide](../../documentation/fx-d43fe89cf645.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 192–195; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes drift {
  from { transform: translate3d(-1.6%, -1%, 0) scale(1); }
  to   { transform: translate3d( 1.8%,  1.4%, 0) scale(1.06); }
}
- /* Blue air. On phones this is what makes the film's edges read as
   light spilling into darkness instead of a video with a border. */
.hero__grade::before {
  content: "";
  position: absolute;
  inset: -14%;
  background:
    radial-gradient(46% 40% at 33% 42%, var(--blue-air), transparent 66%),
    radial-gradient(40% 34% at 69% 56%, rgba(30, 74, 140, .16), transparent 68%);
  mix-blend-mode: screen;
  animation: drift 52s ease-in-out infinite alternate;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d43fe89cf645/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
