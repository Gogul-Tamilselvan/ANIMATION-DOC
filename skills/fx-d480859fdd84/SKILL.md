---
name: fx-d480859fdd84
description: "Recreate .col-glider interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .col-glider interaction

Use the [implementation guide](../../documentation/fx-d480859fdd84.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 564–565; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.col-glider`.

- .col-glider { position: absolute; left: -12px; top: 0; width: 80px; height: 30px; border-radius: 10px; background: rgb(255 255 255 / .07); opacity: 0; pointer-events: none; transition: transform .45s var(--ease), height .45s var(--ease), width .45s var(--ease), opacity .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d480859fdd84/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
