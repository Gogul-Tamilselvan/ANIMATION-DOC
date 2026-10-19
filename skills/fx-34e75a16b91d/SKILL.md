---
name: fx-34e75a16b91d
description: "Recreate scenes · across Scene from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# scenes · across Scene

Use the [implementation guide](../../documentation/fx-34e75a16b91d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/scenes.js) around lines 152–222; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const homes = stays.filter(stay => neighbourhoodOf(stay) === name);
- track.style.transform = travel ? `translate3d(${(-travel * p).toFixed(1)}px, 0, 0)` : '';
- const drawn = easeOut(segment(p, mapStart, 1));
- line.style.strokeDashoffset = (1 - drawn).toFixed(4);
- track.style.transform = 'none';

Keep the original SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-34e75a16b91d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
