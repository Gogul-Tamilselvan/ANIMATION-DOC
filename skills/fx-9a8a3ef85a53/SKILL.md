---
name: fx-9a8a3ef85a53
description: "Recreate experience · tick from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# experience · tick

Use the [implementation guide](../../documentation/fx-9a8a3ef85a53.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.js) around lines 54–60; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- bars.forEach((bar, i) => { bar.style.transform = `scaleX(${i < index ? 1 : i === index ? into.toFixed(4) : 0})`; });

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-9a8a3ef85a53/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
