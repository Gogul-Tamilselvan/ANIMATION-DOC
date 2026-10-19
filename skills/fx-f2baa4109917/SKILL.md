---
name: fx-f2baa4109917
description: "Recreate .flow-edge-label interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .flow-edge-label interaction

Use the [implementation guide](../../documentation/fx-f2baa4109917.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 502–503; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.flow-edge-label`.

- .flow-edge-label { position: absolute; z-index: 2; translate: -50% -50%; padding: 3px 8px; border-radius: 10px; background: #fff; border: 1px solid #dde5f0; font-size: 9.5px; font-weight: 700; color: var(--muted); pointer-events: none; transition: background .3s, color .3s, opacity .3s, border-color .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-f2baa4109917/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
