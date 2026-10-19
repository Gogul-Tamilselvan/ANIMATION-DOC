---
name: fx-3d01d311083f
description: "Recreate Tilted designer orbit with threshold-driven panel and mood reveals · paint from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Tilted designer orbit with threshold-driven panel and mood reveals · paint

Use the [implementation guide](../../documentation/fx-3d01d311083f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/looks.js) around lines 197–229; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- section.style.setProperty('--spin', spin.toFixed(2));
- var x  = R * Math.sin(t);
- var yp = -R * Math.cos(t);
- n.el.style.transform = 'translate3d(' + (x * KU).toFixed(1) + 'px,'
- n.el.style.setProperty('--no', (0.42 + 0.58 * zN).toFixed(2));
- if (med) med.style.setProperty('--sway', sway.toFixed(2) + 'deg');

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-3d01d311083f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
