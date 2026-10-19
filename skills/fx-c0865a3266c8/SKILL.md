---
name: fx-c0865a3266c8
description: "Recreate folio · scroll Base from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# folio · scroll Base

Use the [implementation guide](../../documentation/fx-c0865a3266c8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/folio.js) around lines 410–463; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- scene.style.opacity = exitMul.toFixed(3);
- if (wall)  wall.style.opacity  = (exitMul * 0.95).toFixed(3);
- if (floor) floor.style.opacity = (exitMul * 0.9).toFixed(3);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-c0865a3266c8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
