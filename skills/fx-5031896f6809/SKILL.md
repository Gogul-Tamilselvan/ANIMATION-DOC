---
name: fx-5031896f6809
description: "Recreate .fp[data tier=\"back\"][data placeholder] .fp wash visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .fp[data tier="back"][data placeholder] .fp wash visual treatment

Use the [implementation guide](../../documentation/fx-5031896f6809.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/folio.css) around lines 172–175; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.fp[data-tier="back"][data-placeholder] .fp__wash`.

- background:linear-gradient(160deg, rgba(30,30,34,1) 0%, rgba(9,9,10,1) 100%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-5031896f6809/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
