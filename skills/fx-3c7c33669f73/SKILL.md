---
name: fx-3c7c33669f73
description: "Recreate body.in hero #skip intro visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# body.in hero #skip intro visual treatment

Use the [implementation guide](../../documentation/fx-3c7c33669f73.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/stage.css) around lines 212–217; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `body.in-hero #skip-intro`.

- opacity: 0 !important;
- transition: opacity 0.5s ease, visibility 0s linear 0.5s;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-3c7c33669f73/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
