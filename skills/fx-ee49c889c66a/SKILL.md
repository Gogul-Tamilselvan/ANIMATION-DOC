---
name: fx-ee49c889c66a
description: "Recreate Living photograph wind and pointer ripple from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Living photograph wind and pointer ripple

Use the [implementation guide](../../documentation/fx-ee49c889c66a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 733–983; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `.living`.

- Per-photo painted region maps isolate sway, clouds, fire and glows while excluding people. GLSL applies wind gusts, pointer disturbance, tap ripple, flame distortion, cloud flow and light twinkles.
- const LIFE = {
- swarm: [{ kind: 'ember', rate: 10, at: [0.58, 0.77], spread: 0.05 }, { kind: 'firefly', n: 7, area: [0.04, 0.5, 0.96, 0.97] }],
- const MAP_W = 72, MAP_H = 128, MAPS = {};
- const VERT = 'attribute vec2 p;varying vec2 vUv;void main(){vUv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
- const FRAG = `
- const U = {};
- const U = this.U;

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-ee49c889c66a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
