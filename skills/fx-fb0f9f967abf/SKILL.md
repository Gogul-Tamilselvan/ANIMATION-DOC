---
name: fx-fb0f9f967abf
description: "Recreate scenes · flow Scenes from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# scenes · flow Scenes

Use the [implementation guide](../../documentation/fx-fb0f9f967abf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/scenes.js) around lines 304–319; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const t = easeOut(segment(p, .05, .5));
- card.style.transform = `translate3d(${((1 - t) * 34).toFixed(2)}vw, 0, 0) rotate(${((1 - t) * 9).toFixed(2)}deg)`;
- card.style.opacity = (.2 + t * .8).toFixed(3);
- /* Statements reveal line by line, each line sliding up from behind a mask. */

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-fb0f9f967abf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
