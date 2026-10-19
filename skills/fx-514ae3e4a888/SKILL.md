---
name: fx-514ae3e4a888
description: "Recreate WebGL undulating fabric curtain from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# WebGL undulating fabric curtain

Use the [implementation guide](../../documentation/fx-514ae3e4a888.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/fabric.js) around lines 57–117; the excerpt alone may depend on its surrounding state.

Trigger: Load / viewport / pointer according to module. 

- GLSL fabric renderer deforms textured mesh with state time, amplitude, rotation and translation driven by intro timeline.

Keep the original JavaScript / GSAP / WebGL / GLSL implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-514ae3e4a888/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
