---
name: fx-eb5e867e5537
description: "Recreate .stage-tabs button interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .stage-tabs button interaction

Use the [implementation guide](../../documentation/fx-eb5e867e5537.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 199–200; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.stage-tabs button`.

- .stage-tabs button { transition: color .25s, background .25s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-eb5e867e5537/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
