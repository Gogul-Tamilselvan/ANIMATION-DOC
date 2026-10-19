---
name: fx-d25827c67831
description: "Recreate Petalsway keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Petalsway keyframe effect

Use the [implementation guide](../../documentation/fx-d25827c67831.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/memory.css) around lines 246–249; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes petalSway {
  from { transform: translate3d(-2.2vw, 0, 0) rotate(-24deg); }
  to   { transform: translate3d( 2.2vw, 0, 0) rotate( 38deg); }
}
- .petal__i {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 62% 38% 55% 45% / 68% 62% 38% 32%;
  background:
    radial-gradient(closest-side at 38% 34%,
      var(--c1) 0%, var(--c2) 62%, rgba(138, 82, 48, 0) 100%);
  opacity: var(--op);
  filter: blur(var(--soft));
  will-change: transform;
  animation: petalSway var(--sway) ease-in-out var(--delay) infinite alternate;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d25827c67831/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
