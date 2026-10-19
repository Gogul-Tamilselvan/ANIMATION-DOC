---
name: fx-1c8e3d6eb39d
description: "Recreate Volumetric Fog — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Volumetric Fog — original sequence

Use the [implementation guide](../../documentation/fx-1c8e3d6eb39d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/webgl/VolumetricFog.tsx) around lines 1–123; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Fake-volumetric atmosphere. Camera-facing fbm planes at several depths — dark smoke bodies for occlusion + additive green haze for the "volumetric lighting". A radial fade hides the plane edges so it reads as boundless fog. Lightning flashes and the storm energy pump the brightness.

Keep the original React / React Three Fiber / Three.js / WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-1c8e3d6eb39d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
