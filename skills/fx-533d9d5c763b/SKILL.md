---
name: fx-533d9d5c763b
description: "Recreate .b card visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .b card visual treatment

Use the [implementation guide](../../documentation/fx-533d9d5c763b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 2114–2121; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.b-card`.

- position: static;
top: auto;
left: auto;
height: auto;
margin: 0;
flex: 0 0 78vw;
aspect-ratio: 78 / 78;
scroll-snap-align: start;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-533d9d5c763b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
