---
name: fx-9cb5a4f6f277
description: "Recreate .wire-hot interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .wire-hot interaction

Use the [implementation guide](../../documentation/fx-9cb5a4f6f277.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 465–466; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.wire-hot`.

- .wire-hot { fill: none; stroke: var(--blue); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; filter: drop-shadow(0 0 4px rgb(44 156 250 / .55)); transition: stroke-dashoffset .64s cubic-bezier(.45, 0, .55, 1) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-9cb5a4f6f277/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
