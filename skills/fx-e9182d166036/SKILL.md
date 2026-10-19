---
name: fx-e9182d166036
description: "Recreate .au ed veil visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .au ed veil visual treatment

Use the [implementation guide](../../documentation/fx-e9182d166036.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/auth.css) around lines 110–115; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.au-ed-veil`.

- linear-gradient(100deg, rgba(8, 16, 10, 0.82) 0%, rgba(8, 16, 10, 0.44) 34%, rgba(8, 16, 10, 0.08) 62%, rgba(8, 16, 10, 0.22) 100%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e9182d166036/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
