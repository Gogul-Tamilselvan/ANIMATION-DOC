---
name: fx-bd1c7c252134
description: "Recreate Particle Field — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Particle Field — original sequence

Use the [implementation guide](../../documentation/fx-bd1c7c252134.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/webgl/ParticleField.tsx) around lines 1–177; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- GPU particle field. One configurable system used twice:  - "dust"  : the void — a deep, slowly curling volume that fills 3D space  - "ember" : warm motes that rise, layered in front as atmosphere over video  Everything animates on the GPU (simplex curl + mouse repulsion), so tens of thousands of points cost almost nothing on the CPU side.

Keep the original React / React Three Fiber / Three.js / WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-bd1c7c252134/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
