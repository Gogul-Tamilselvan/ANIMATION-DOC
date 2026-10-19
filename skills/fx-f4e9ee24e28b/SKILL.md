---
name: fx-f4e9ee24e28b
description: "Recreate Living reference-room relighting from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Living reference-room relighting

Use the [implementation guide](../../documentation/fx-f4e9ee24e28b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/gl/shaders4.js) around lines 1–108; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- Reference plate shader awakens overhead structure and floor separately, travelling spark ignites circle, overhead glints breathe and wet reflections shimmer with slow scrolling grain; pointer parallax/dolly preserve source-space registration.

Keep the original Three.js / WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-f4e9ee24e28b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
