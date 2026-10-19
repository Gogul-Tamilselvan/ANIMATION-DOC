---
name: fx-3f3514e5ea27
description: "Recreate Creative universe light-material shader suite from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Creative universe light-material shader suite

Use the [implementation guide](../../documentation/fx-3f3514e5ea27.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/gl/shaders2.js) around lines 1–450; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Parked procedural engine: rotating broken core arcs pulse, rounded tool cards resolve focus and graphite sheen, depth-banded hot ribbon cools with history, point embers have depth-of-field, silhouette receives source-facing rim and dark debris rotates.

Keep the original WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-3f3514e5ea27/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Procedural scene2 is retained but parked; active src/scene2/boot2.js plays supplied film. A separate original-engine adapter is needed to preview this dormant implementation.
