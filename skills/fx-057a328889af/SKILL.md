---
name: fx-057a328889af
description: "Recreate Pointer-projected timeline clock control from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Pointer-projected timeline clock control

Use the [implementation guide](../../documentation/fx-057a328889af.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/scene3/boot3.js) around lines 125–197; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- Pointer projects onto polyline through year-card centers instead of cursor-x; continuous damped 0..5 time controls clock hand and active node. Mobile taps/keyboard select year buttons; intro hand authority blends to user.

Keep the original Three.js / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-057a328889af/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
