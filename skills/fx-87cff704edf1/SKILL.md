---
name: fx-87cff704edf1
description: "Recreate .hud pillbox visual treatment from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# .hud pillbox visual treatment

Use the [implementation guide](../../documentation/fx-87cff704edf1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/css/style.css) around lines 129–139; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.hud__pillbox`.

- text-transform: uppercase;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-87cff704edf1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
