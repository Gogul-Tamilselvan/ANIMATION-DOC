---
name: fx-4822e65dd800
description: "Recreate .w track, .k panels, .b cards visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .w track, .k panels, .b cards visual treatment

Use the [implementation guide](../../documentation/fx-4822e65dd800.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 2091–2102; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.w-track, .k-panels, .b-cards`.

- display: flex;
overflow-x: auto;
overflow-y: hidden;
scroll-snap-type: x mandatory;
-webkit-overflow-scrolling: touch;
overscroll-behavior-x: contain;
/* never trap vertical scrolling */
    scrollbar-width: none;
-ms-overflow-style: none;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-4822e65dd800/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
