---
name: fx-7cce899515e3
description: "Recreate .li-as button interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .li-as button interaction

Use the [implementation guide](../../documentation/fx-7cce899515e3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 386–387; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.li-as button`.

- .li-as button { padding: 6px 9px; border-radius: 8px; font-size: 10.5px; font-weight: 600; color: var(--mu); transition: background .25s, color .25s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-7cce899515e3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
