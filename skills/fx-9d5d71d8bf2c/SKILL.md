---
name: fx-9d5d71d8bf2c
description: "Recreate main · frame from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · frame

Use the [implementation guide](../../documentation/fx-9d5d71d8bf2c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 190–217; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- ctx.drawImage(sprite, g.x - g.r, g.y - g.r, g.r * 2, g.r * 2);
- var tw = 0.72 + 0.28 * Math.sin(p.tw + p.life * 9);
- ctx.drawImage(sprite, p.x - r, p.y - r, r * 2, r * 2);

Keep the original GSAP / requestAnimationFrame / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-9d5d71d8bf2c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
