---
name: fx-56d33595bfd5
description: "Recreate .li-options button interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .li-options button interaction

Use the [implementation guide](../../documentation/fx-56d33595bfd5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 365–366; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.li-options button`.

- .li-options button { padding: 7px 11px; border-radius: 16px; border: 1px solid #9cc5f2; background: #fff; color: #1d6fd8; font-size: 11.5px; transition: background .2s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-56d33595bfd5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
