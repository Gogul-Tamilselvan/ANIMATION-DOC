---
name: fx-dc8242be4a9f
description: "Recreate Photo-local petal, seed, spark, firefly and bird swarms from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Photo-local petal, seed, spark, firefly and bird swarms

Use the [implementation guide](../../documentation/fx-dc8242be4a9f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 983–1188; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `.shade`.

- Swarm renderer assigns particles to image-coordinate regions. Solid petals/seeds/birds paint before additive lights; tap emits scene-appropriate particles; coarse devices reduce density.
- const GLOWS = {};
- const DENS = COARSE ? 0.7 : 1;
- const W = this.W, H = this.H, k = g.kind;
- const A = g.area;
- const A = g.area;
- const A = g.area;
- const P = this.ptr, r = this.win.getBoundingClientRect();
- const LIVES = [];

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-dc8242be4a9f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
