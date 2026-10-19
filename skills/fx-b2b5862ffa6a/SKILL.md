---
name: fx-b2b5862ffa6a
description: "Recreate .li-convos button interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .li-convos button interaction

Use the [implementation guide](../../documentation/fx-b2b5862ffa6a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 302–303; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.li-convos button`.

- .li-convos button { width: 100%; display: grid; grid-template-columns: 40px minmax(0, 1fr); column-gap: 10px; row-gap: 3px; padding: 10px; border-radius: 13px; text-align: left; transition: background .2s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-b2b5862ffa6a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
