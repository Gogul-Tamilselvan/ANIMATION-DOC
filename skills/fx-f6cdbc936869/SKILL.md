---
name: fx-f6cdbc936869
description: "Recreate .au or::before visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .au or::before visual treatment

Use the [implementation guide](../../documentation/fx-f6cdbc936869.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/auth.css) around lines 392–396; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.au-or::before`.

- background: linear-gradient(90deg, transparent, rgba(184, 154, 98, 0.55) 18%, rgba(184, 154, 98, 0.55) 82%, transparent);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-f6cdbc936869/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
