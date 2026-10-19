---
name: fx-c09c3be670d8
description: "Recreate .li-bars i::after interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .li-bars i::after interaction

Use the [implementation guide](../../documentation/fx-c09c3be670d8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 432–433; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.li-bars i::after`.

- .li-bars i::after { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: var(--w, 0%); border-radius: inherit; background: var(--web); transition: width .9s var(--ease) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-c09c3be670d8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
