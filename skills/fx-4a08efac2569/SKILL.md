---
name: fx-4a08efac2569
description: "Recreate .w card visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .w card visual treatment

Use the [implementation guide](../../documentation/fx-4a08efac2569.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 2108–2109; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.w-card`.

- flex: 0 0 76vw;
max-width: none;
scroll-snap-align: start;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-4a08efac2569/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
