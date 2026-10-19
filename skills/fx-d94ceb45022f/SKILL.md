---
name: fx-d94ceb45022f
description: "Recreate .route-option interaction from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# .route-option interaction

Use the [implementation guide](../../documentation/fx-d94ceb45022f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 6–6; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.route-option`.

- .route-option { position:relative;display:flex;align-items:center;padding:10px;gap:18px;border:1px solid #e4d6e521;cursor:pointer;transition:.3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d94ceb45022f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
