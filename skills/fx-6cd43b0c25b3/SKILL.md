---
name: fx-6cd43b0c25b3
description: "Recreate Winged walker and crow flock from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Winged walker and crow flock

Use the [implementation guide](../../documentation/fx-6cd43b0c25b3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/WalkSection.jsx) around lines 373–611; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `#world`.

- Scroll 0–.46 advances the walking transparent figure from darkness into red light; procedural front/back crows gather on depth-sorted orbits and scatter after .47.
- const R = fw * 0.95;

Keep the original React / WebGL / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-6cd43b0c25b3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
