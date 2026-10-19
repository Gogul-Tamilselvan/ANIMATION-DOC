---
name: fx-13cb3511d27d
description: "Recreate &:hover interaction from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# &:hover interaction

Use the [implementation guide](../../documentation/fx-13cb3511d27d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/footer/footer.scss) around lines 64–67; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `&:hover`.

- opacity: 0.77;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-13cb3511d27d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
