---
name: fx-32871e46a4ef
description: "Recreate .au field:hover interaction from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .au field:hover interaction

Use the [implementation guide](../../documentation/fx-32871e46a4ef.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/auth.css) around lines 252–253; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.au-field:hover`.

- border-color: rgba(184, 154, 98, 0.84);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-32871e46a4ef/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
