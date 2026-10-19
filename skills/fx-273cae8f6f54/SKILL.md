---
name: fx-273cae8f6f54
description: "Recreate Time-machine clock and rail light shaders from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Time-machine clock and rail light shaders

Use the [implementation guide](../../documentation/fx-273cae8f6f54.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/gl/shaders3.js) around lines 1–433; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Warm reflective floor independently rotating rings; giant dial ticks and ornate companion hand, active-year beam and impact flood, double timeline arc with travelling energy and luminous nodes, source-aware silhouette rim and front floor arcs.

Keep the original WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-273cae8f6f54/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
