---
name: fx-a43d7528fffb
description: "Recreate Ignite keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Ignite keyframe effect

Use the [implementation guide](../../documentation/fx-a43d7528fffb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 305–328; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes ignite {
  0% {
    opacity: 0;
    --sweep: -30%;
    filter: blur(var(--ignite-blur));
    transform: translate3d(0, 22px, 0) scale(.972);
  }
  30% {
    opacity: .55;
    --sweep: 70%;
    filter: blur(var(--ignite-blur-mid));
  }
  60% {
    opacity: .93;
    --sweep: 140%;
    filter: blur(var(--ignite-blur-late));
  }
  100% {
    opacity: 1;
    --sweep: 190%;
    filter: blur(0px);
    transform: translate3d(0, 0, 0) scale(1);
  }
}
- /* The reveal.
   Opacity only ever climbs — the earlier version dipped mid-animation for a
   neon flicker, which is precisely the kind of flourish that costs legibility.
   Sharp by ~1.3s, fully settled at 2.2s, then it holds. */
.is-lit .hero__title {
  animation: ignite 2200ms cubic-bezier(.20, .64, .26, 1) both;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-a43d7528fffb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
