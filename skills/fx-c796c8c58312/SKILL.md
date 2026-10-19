---
name: fx-c796c8c58312
description: "Recreate type — original sequence from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# type — original sequence

Use the [implementation guide](../../documentation/fx-c796c8c58312.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/scene/type.js) around lines 1–150; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- @param {number} capHeightPx desired cap height in device pixels @param {number} maxTexture  gl.MAX_TEXTURE_SIZE
- const TEXT = 'GIREESH';
- export const TARGET_RATIO = 3.121;

Keep the original Canvas 2D / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-c796c8c58312/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
