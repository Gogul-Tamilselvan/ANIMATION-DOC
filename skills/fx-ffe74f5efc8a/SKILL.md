---
name: fx-ffe74f5efc8a
description: "Recreate .li-suggest button interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .li-suggest button interaction

Use the [implementation guide](../../documentation/fx-ffe74f5efc8a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 379–380; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.li-suggest button`.

- .li-suggest button { flex-shrink: 0; padding: 6px 11px; border-radius: 16px; border: 1px solid var(--bd); background: #fff; color: var(--mu); font-size: 11px; transition: color .2s, border-color .2s, transform .2s, background .2s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-ffe74f5efc8a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
