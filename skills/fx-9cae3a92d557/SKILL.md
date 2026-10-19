---
name: fx-9cae3a92d557
description: "Recreate GPU curling void dust from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# GPU curling void dust

Use the [implementation guide](../../documentation/fx-9cae3a92d557.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/webgl/ParticleField.tsx) around lines 32–176; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- GPU simplex curl and pointer repulsion animate 3D dust positions; buffer attributes hold seeded starts; useFrame supplies time, energy and fade without rebuilding geometry.

Keep the original React / React Three Fiber / Three.js / WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-9cae3a92d557/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
