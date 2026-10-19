---
name: fx-8ccc2a4b9166
description: "Recreate Four-frame row with forward-to-camera active print transitions · frame from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Four-frame row with forward-to-camera active print transitions · frame

Use the [implementation guide](../../documentation/fx-8ccc2a4b9166.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/story.js) around lines 187–204; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.story__pimg`.

- section.style.setProperty('--px', (px * 1.0).toFixed(2) + '%');
- section.style.setProperty('--py', (py * 0.7).toFixed(2) + '%');
- section.style.setProperty('--ox', (px * 1.2).toFixed(2) + 'deg');
- section.style.setProperty('--oy', (py * 0.8).toFixed(2) + 'deg');
- if (pi) pi.style.setProperty('--tx', (px * -6).toFixed(1));

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-8ccc2a4b9166/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
