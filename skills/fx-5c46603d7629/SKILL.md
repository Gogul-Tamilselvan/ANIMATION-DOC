---
name: fx-5c46603d7629
description: "Recreate Continuous three-dimensional print queue and scroll-controlled handoffs · frame from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Continuous three-dimensional print queue and scroll-controlled handoffs · frame

Use the [implementation guide](../../documentation/fx-5c46603d7629.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/behind.js) around lines 195–210; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- section.style.setProperty('--px', (px * 1.1).toFixed(2) + '%');
- section.style.setProperty('--py', (py * 0.8).toFixed(2) + '%');
- section.style.setProperty('--ox', (px * 1.3).toFixed(2) + 'deg');
- section.style.setProperty('--oy', (py * 0.9).toFixed(2) + 'deg');

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-5c46603d7629/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
