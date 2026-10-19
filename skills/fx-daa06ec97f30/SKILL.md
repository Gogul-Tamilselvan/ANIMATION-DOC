---
name: fx-daa06ec97f30
description: "Recreate .live-chip interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .live-chip interaction

Use the [implementation guide](../../documentation/fx-daa06ec97f30.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 154–156; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.live-chip`.

- .live-chip { display: inline-flex; align-items: center; gap: 8px; height: 38px; padding: 0 14px 0 12px; margin-left: auto; min-width: 0; flex: 0 1 340px; border-radius: 30px; font-size: 11.5px; overflow: hidden; background: rgb(12 52 116 / .05); transition: background .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-daa06ec97f30/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
