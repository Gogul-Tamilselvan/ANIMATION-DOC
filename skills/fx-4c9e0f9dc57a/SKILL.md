---
name: fx-4c9e0f9dc57a
description: "Recreate Tilted designer orbit with threshold-driven panel and mood reveals · frame from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Tilted designer orbit with threshold-driven panel and mood reveals · frame

Use the [implementation guide](../../documentation/fx-4c9e0f9dc57a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/looks.js) around lines 230–249; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- section.style.setProperty('--px', (px * 1.3).toFixed(2) + '%');
- section.style.setProperty('--py', (py * 1.0).toFixed(2) + '%');
- section.style.setProperty('--ox', (px * 2.2).toFixed(2) + 'deg');
- section.style.setProperty('--oy', (py * 1.6).toFixed(2) + 'deg');

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-4c9e0f9dc57a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
