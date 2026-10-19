---
name: fx-a62f4a4d0d5a
description: "Recreate scenes · dome Motion from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# scenes · dome Motion

Use the [implementation guide](../../documentation/fx-a62f4a4d0d5a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/scenes.js) around lines 100–115; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const centre = lerp(start, vh / 2, t);
- dome.style.transform = `translate3d(-50%, ${(centre - size / 2).toFixed(1)}px, 0) scale(${lerp(1, cover, t).toFixed(4)})`;

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-a62f4a4d0d5a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
