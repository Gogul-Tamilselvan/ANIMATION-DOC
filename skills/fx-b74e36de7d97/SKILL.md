---
name: fx-b74e36de7d97
description: "Recreate .dp-chip interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .dp-chip interaction

Use the [implementation guide](../../documentation/fx-b74e36de7d97.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 248–249; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.dp-chip`.

- .dp-chip { display: inline-flex; align-items: center; gap: 5px; padding: 7px 12px; border-radius: 20px; border: 1px solid #9cc5df; background: #fff; font-size: 11px; transition: background .25s, border-color .25s, transform .25s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-b74e36de7d97/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
