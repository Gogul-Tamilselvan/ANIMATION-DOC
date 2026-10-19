---
name: fx-250c493b0dcb
description: "Recreate Hellfire chapter shockwave shader from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# Hellfire chapter shockwave shader

Use the [implementation guide](../../documentation/fx-250c493b0dcb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/atmos.js) around lines 1–165; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Chapter depth warms edge hellfire, heat warps fire/smoke, embers rise, ash drifts; a story beat sends expanding shockwave and sparks, temporarily reflecting stronger light into surrounding flames.
- const FRAG = `#version 300 es

Keep the original GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-250c493b0dcb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
