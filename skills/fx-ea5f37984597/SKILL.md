---
name: fx-ea5f37984597
description: "Recreate index · resize from Minimalistic-main using the preserved source implementation. Use when this exact effect is requested."
---

# index · resize

Use the [implementation guide](../../documentation/fx-ea5f37984597.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Minimalistic-main/src/components/pages/index/index.js) around lines 723–851; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- tl.from(shapeContainer.position, {
- duration: 2.4,
- ease: 'circ.out',
- tl.from(
- { y: Math.PI, z: -Math.PI, duration: 8, ease: 'power1.inOut' },
- gsap.to(
- duration: 0.8,
- ease: 'power2.out',

Keep the original GSAP / ScrollTrigger / Canvas 2D / WebGL / Three.js / requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-ea5f37984597/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
