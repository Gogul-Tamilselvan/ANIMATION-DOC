---
name: fx-83d037a36fd6
description: "Recreate paper · ink Mask from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# paper · ink Mask

Use the [implementation guide](../../documentation/fx-83d037a36fd6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/lib/paper.ts) around lines 60–76; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- <filter id='m' color-interpolation-filters='sRGB'>
- </filter>
- <rect width='900' height='900' filter='url(#m)'/>
- * Inverted crease map: near-black, with the creases as the only bright pixels.
- * Screen-blended it textures a black sheet and does almost nothing to a white

Keep the original SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-83d037a36fd6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
