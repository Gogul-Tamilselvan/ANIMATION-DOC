---
name: fx-f826d10ec45b
description: "Recreate GPU rising foreground embers from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# GPU rising foreground embers

Use the [implementation guide](../../documentation/fx-f826d10ec45b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/webgl/ParticleField.tsx) around lines 86–150; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- The ember branch loops vertical positions upward, warm point sprites sit in front of footage, additive blending and depth placement distinguish it from the deep dust system.

Keep the original React / React Three Fiber / Three.js / WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-f826d10ec45b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
