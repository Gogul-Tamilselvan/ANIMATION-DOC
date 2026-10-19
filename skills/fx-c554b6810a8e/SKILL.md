---
name: fx-c554b6810a8e
description: "Recreate .li-stages li::before interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .li-stages li::before interaction

Use the [implementation guide](../../documentation/fx-c554b6810a8e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 408–409; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.li-stages li::before`.

- .li-stages li::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 4px; border-radius: 4px; background: #e8edf5; transition: background .5s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-c554b6810a8e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
