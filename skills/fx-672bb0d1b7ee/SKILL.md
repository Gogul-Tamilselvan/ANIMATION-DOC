---
name: fx-672bb0d1b7ee
description: "Recreate .paper fibre animation from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# .paper fibre animation

Use the [implementation guide](../../documentation/fx-672bb0d1b7ee.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/app/globals.css) around lines 178–185; the excerpt alone may depend on its surrounding state.

Trigger: Continuous / element mounted. Target: `.paper-fibre`.

- mix-blend-mode: multiply;
- will-change: transform;
- animation: fibre-drift 46s var(--ease-breath, cubic-bezier(0.45, 0, 0.55, 1)) infinite;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-672bb0d1b7ee/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
