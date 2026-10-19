---
name: fx-305106829640
description: "Recreate .vid.is-minimised .vid-frame interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .vid.is-minimised .vid-frame interaction

Use the [implementation guide](../../documentation/fx-305106829640.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 621–622; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.vid.is-minimised .vid-frame`.

- .vid.is-minimised .vid-frame { box-shadow: 0 30px 60px -40px rgb(12 52 116 / .4), 0 0 0 1px rgb(12 52 116 / .07) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-305106829640/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
