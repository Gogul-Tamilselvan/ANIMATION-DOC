---
name: fx-7efd4d63fbb4
description: "Recreate .wire-halo interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .wire-halo interaction

Use the [implementation guide](../../documentation/fx-7efd4d63fbb4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 469–470; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.wire-halo`.

- .wire-halo { fill: rgb(44 156 250 / .22); opacity: 0; transition: opacity .2s; animation: halo .8s ease-in-out infinite }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-7efd4d63fbb4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
