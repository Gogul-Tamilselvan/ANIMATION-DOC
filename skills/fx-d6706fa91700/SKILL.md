---
name: fx-d6706fa91700
description: "Recreate Sparks — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Sparks — original sequence

Use the [implementation guide](../../documentation/fx-d6706fa91700.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/webgl/Sparks.tsx) around lines 1–158; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Pooled spark bursts. Each lightning strike (and the Scene-04 detonation) throws a cluster of hot embers that arc out with gravity and drag, then die. CPU-integrated — trivial at this count — and drawn additively so bloom melts them into glowing sparks.
- const HALF_W = 5.4;
- const HALF_H = 3.1;
- const COUNT = 1400;

Keep the original React / React Three Fiber / Three.js / WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-d6706fa91700/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
