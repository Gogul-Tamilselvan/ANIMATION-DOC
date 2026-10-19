---
name: fx-9e0de658a87c
description: "Recreate Distressed letter dissolve and packed-alpha figure compositor from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Distressed letter dissolve and packed-alpha figure compositor

Use the [implementation guide](../../documentation/fx-9e0de658a87c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/gl/shaders.js) around lines 1–261; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Hero shader composes mottled black background, worn directional glyph dissolve and vertical smear, packed colour+matte walking figure with red silhouette rim, contact shadow and film grain/red bloom/vignette.
- export const VERT = `#version 300 es
- export const FRAG_BG = `#version 300 es
- export const FRAG_LETTER = `#version 300 es
- export const FRAG_FIGURE = `#version 300 es
- export const FRAG_SHADOW = `#version 300 es
- export const FRAG_POST = `#version 300 es

Keep the original WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-9e0de658a87c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
