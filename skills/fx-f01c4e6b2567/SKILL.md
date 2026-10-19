---
name: fx-f01c4e6b2567
description: "Recreate .carousel-controls button interaction from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .carousel-controls button interaction

Use the [implementation guide](../../documentation/fx-f01c4e6b2567.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/globals.css) around lines 7–7; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.carousel-controls button`.

- .carousel-controls button { background:none;border:1px solid #839d72;border-radius:50%;width:43px;height:43px;display:grid;place-items:center;transition:background .25s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-f01c4e6b2567/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
