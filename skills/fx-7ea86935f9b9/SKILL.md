---
name: fx-7ea86935f9b9
description: "Recreate .dp-rail button interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .dp-rail button interaction

Use the [implementation guide](../../documentation/fx-7ea86935f9b9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 223–224; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.dp-rail button`.

- .dp-rail button { position: relative; width: 100%; height: 100%; padding: 9px 10px; border: 1px solid var(--line); border-radius: 12px; background: #fff; text-align: left; display: flex; flex-direction: column; gap: 2px; overflow: hidden; transition: border-color .3s, background .3s, box-shadow .3s, transform .35s var(--ease) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-7ea86935f9b9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
