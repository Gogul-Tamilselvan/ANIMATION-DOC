---
name: fx-8a56587aa8e0
description: "Recreate .fp[data accent=\"dark\"][data placeholder] .fp wash visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .fp[data accent="dark"][data placeholder] .fp wash visual treatment

Use the [implementation guide](../../documentation/fx-8a56587aa8e0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/folio.css) around lines 166–169; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.fp[data-accent="dark"][data-placeholder] .fp__wash`.

- background:linear-gradient(152deg, rgba(20,20,22,1) 0%, rgba(7,7,8,1) 100%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-8a56587aa8e0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
