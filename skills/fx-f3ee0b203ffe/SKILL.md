---
name: fx-f3ee0b203ffe
description: "Recreate Tilted designer orbit with threshold-driven panel and mood reveals · apply from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Tilted designer orbit with threshold-driven panel and mood reveals · apply

Use the [implementation guide](../../documentation/fx-f3ee0b203ffe.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/looks.js) around lines 160–196; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- if (rule) rule.style.setProperty('--pip', (30 + active * 14) + '%');
- var tiltS = Math.sin(TILT * Math.PI / 180);
- var tiltC = Math.cos(TILT * Math.PI / 180);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-f3ee0b203ffe/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
