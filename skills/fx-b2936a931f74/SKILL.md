---
name: fx-b2936a931f74
description: "Recreate atmosphere · create Atmosphere from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# atmosphere · create Atmosphere

Use the [implementation guide](../../documentation/fx-b2936a931f74.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/fx/atmosphere.js) around lines 15–20; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- export function createAtmosphere (canvas) {
  const ctx = canvas.getContext('2d', { alpha: true })
  let w = 0
  let h = 0
  let dpr = quality.dpr

Keep the original GSAP / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-b2936a931f74/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
