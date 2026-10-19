---
name: fx-f93f3f528a21
description: "Recreate experience · tag Reveals from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# experience · tag Reveals

Use the [implementation guide](../../documentation/fx-f93f3f528a21.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.js) around lines 146–157; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- for (const element of $$(selector, root).filter(item => !item.dataset.reveal)) {
- element.style.setProperty('--i', Math.min(index, 7));

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-f93f3f528a21/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
