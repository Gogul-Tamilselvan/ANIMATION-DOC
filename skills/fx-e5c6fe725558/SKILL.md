---
name: fx-e5c6fe725558
description: "Recreate .orbit product:hover .product tooltip,.orbit product:focus visible .product tooltip interaction from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# .orbit product:hover .product tooltip,.orbit product:focus visible .product tooltip interaction

Use the [implementation guide](../../documentation/fx-e5c6fe725558.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/globals.css) around lines 40–41; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.orbit-product:hover .product-tooltip,.orbit-product:focus-visible .product-tooltip`.

- opacity:1;
- transform:translateY(0)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e5c6fe725558/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
