---
name: fx-f6e689a9e3e6
description: "Recreate scenes · dusk Scene from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# scenes · dusk Scene

Use the [implementation guide](../../documentation/fx-f6e689a9e3e6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/scenes.js) around lines 286–303; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- image.style.transform = `scale(${lerp(1.14, 1, segment(p, 0, .5)).toFixed(4)})`;
- note.style.opacity = segment(p, .08, .18).toFixed(3);
- const t = ease(segment(p, .5, .9));
- list.style.opacity = note.style.opacity = (segment(p, .08, .18) * (1 - segment(p, .5, .62))).toFixed(3);
- inner.style.opacity = segment(p, .7, .86).toFixed(3);
- inner.style.transform = `translate3d(-50%, calc(-50% + ${((1 - segment(p, .7, .95)) * 70).toFixed(1)}px), 0)`;

Keep the original Framer Motion implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-f6e689a9e3e6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
