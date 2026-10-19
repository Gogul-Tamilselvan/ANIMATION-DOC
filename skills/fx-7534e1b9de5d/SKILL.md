---
name: fx-7534e1b9de5d
description: "Recreate .li-filters button interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .li-filters button interaction

Use the [implementation guide](../../documentation/fx-7534e1b9de5d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 291–292; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.li-filters button`.

- .li-filters button { flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 5px; padding: 7px 4px; border-radius: 9px; font-size: 11px; color: var(--mu); transition: background .2s, color .2s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-7534e1b9de5d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
