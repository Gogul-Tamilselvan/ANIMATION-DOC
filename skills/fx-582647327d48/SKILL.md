---
name: fx-582647327d48
description: "Recreate Depth-banded light-painting energy ribbon from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Depth-banded light-painting energy ribbon

Use the [implementation guide](../../documentation/fx-582647327d48.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/scene2/ribbon.js) around lines 1–141; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Parametric head follows incommensurate orbit/drifts; camera-facing strip rebuilds from head history, white-hot head cools into red trail, fragment z-band gate interleaves ribbon behind figure and before cards. Parked original implementation; active boot2 currently uses film.
- const SEGMENTS = 340;
- const TRAIL_SECONDS = 7.5;
- const R = 2.9 + 1.5 * Math.sin(t * 0.21 + 1.2);

Keep the original GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-582647327d48/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Procedural scene2 is retained but parked; active src/scene2/boot2.js plays supplied film. A separate original-engine adapter is needed to preview this dormant implementation.
