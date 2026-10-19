---
name: fx-cc7c4eb3a0d5
description: "Recreate Twenty pulse cable journey from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Twenty pulse cable journey

Use the [implementation guide](../../documentation/fx-cc7c4eb3a0d5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Journey/LightJourney.tsx) around lines 135–381; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#journey`.

- Twenty wavy light cables (ten mobile) use additive shader pulses, 26 phase units, progress palette blue/orange/coral/purple/green, mouse sway and a white return after .9.
- const STEPS = 26;
- scrub: 0.6,

Keep the original React / GSAP / ScrollTrigger / Three.js / WebGL / Canvas 2D / GLSL / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-cc7c4eb3a0d5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
