---
name: fx-62c82654f59f
description: "Recreate Grain keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Grain keyframe effect

Use the [implementation guide](../../documentation/fx-62c82654f59f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 211–218; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes grain {
  0%   { transform: translate3d(0, 0, 0); }
  20%  { transform: translate3d(-6%, 4%, 0); }
  40%  { transform: translate3d(5%, -5%, 0); }
  60%  { transform: translate3d(-4%, -3%, 0); }
  80%  { transform: translate3d(6%, 3%, 0); }
  100% { transform: translate3d(0, 0, 0); }
}
- /* ---------- film grain ----------
   Oversized and moved by transform so it composites on the GPU.
   Overlay keeps true blacks black. */
.hero__grain {
  position: absolute;
  inset: -140px;
  z-index: 2;
  pointer-events: none;
  opacity: .055;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
  animation: grain 1.1s steps(5) infinite;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-62c82654f59f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
