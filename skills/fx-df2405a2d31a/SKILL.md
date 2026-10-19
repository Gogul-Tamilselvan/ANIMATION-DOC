---
name: fx-df2405a2d31a
description: "Recreate .li-search:focus-within interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .li-search:focus-within interaction

Use the [implementation guide](../../documentation/fx-df2405a2d31a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 280–281; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.li-search:focus-within`.

- .li-search:focus-within { border-color: rgb(44 156 250 / .6); box-shadow: 0 0 0 3px rgb(44 156 250 / .14) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-df2405a2d31a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
