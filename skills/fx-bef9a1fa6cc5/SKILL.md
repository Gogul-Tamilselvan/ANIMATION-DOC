---
name: fx-bef9a1fa6cc5
description: "Recreate button:focus visible,a:focus visible,input:focus visible,select:focus visible interaction from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# button:focus visible,a:focus visible,input:focus visible,select:focus visible interaction

Use the [implementation guide](../../documentation/fx-bef9a1fa6cc5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/styles.css) around lines 2–2; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible`.

- outline:2px solid currentColor;
outline-offset:5px

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-bef9a1fa6cc5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
