---
name: fx-a159117e0c1d
description: "Recreate &:focus visible interaction from Minimalistic-main using the preserved source implementation. Use when this exact effect is requested."
---

# &:focus visible interaction

Use the [implementation guide](../../documentation/fx-a159117e0c1d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Minimalistic-main/src/components/layout/footer/footer.scss) around lines 99–105; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `&:focus-visible`.

- outline: 2px solid rgba(255, 255, 255, 0.7);
outline-offset: 3px;
border-radius: 6px;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-a159117e0c1d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
