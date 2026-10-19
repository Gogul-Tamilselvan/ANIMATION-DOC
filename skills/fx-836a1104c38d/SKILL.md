---
name: fx-836a1104c38d
description: "Recreate .au ed r .au ed veil visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .au ed r .au ed veil visual treatment

Use the [implementation guide](../../documentation/fx-836a1104c38d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/auth.css) around lines 115–118; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.au-ed-r .au-ed-veil`.

- background: linear-gradient(260deg, rgba(8, 16, 10, 0.72) 0%, rgba(8, 16, 10, 0.28) 36%, rgba(8, 16, 10, 0.06) 66%, rgba(8, 16, 10, 0.3) 100%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-836a1104c38d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
