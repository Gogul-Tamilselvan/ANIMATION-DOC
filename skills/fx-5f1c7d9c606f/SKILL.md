---
name: fx-5f1c7d9c606f
description: "Recreate .pan frame visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pan frame visual treatment

Use the [implementation guide](../../documentation/fx-5f1c7d9c606f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/space.css) around lines 132–147; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.pan__frame`.

- box-shadow:0 0 0 1px rgba(255,255,255,.09),
- transition:transform .6s cubic-bezier(.22,.61,.36,1),
- box-shadow .5s cubic-bezier(.22,.61,.36,1);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-5f1c7d9c606f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
