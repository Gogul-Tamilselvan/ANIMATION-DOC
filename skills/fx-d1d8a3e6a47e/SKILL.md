---
name: fx-d1d8a3e6a47e
description: "Recreate .k go:active, .b go:active, .xt go:active interaction from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .k go:active, .b go:active, .xt go:active interaction

Use the [implementation guide](../../documentation/fx-d1d8a3e6a47e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 2132–2133; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.k-go:active, .b-go:active, .xt-go:active`.

- transform: scale(0.9);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d1d8a3e6a47e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
