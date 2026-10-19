---
name: fx-9ed93f757420
description: "Recreate .studio row .polaroid slot:hover interaction from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# .studio row .polaroid slot:hover interaction

Use the [implementation guide](../../documentation/fx-9ed93f757420.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/app/globals.css) around lines 572–575; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.studio-row .polaroid-slot:hover`.

- opacity: 1;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-9ed93f757420/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
