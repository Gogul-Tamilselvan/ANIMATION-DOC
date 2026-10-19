---
name: fx-934065ec9b3e
description: "Recreate .emotion card:after,.collection photo:after,.gallery item button:after transition from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .emotion card:after,.collection photo:after,.gallery item button:after transition

Use the [implementation guide](../../documentation/fx-934065ec9b3e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/live.css) around lines 71–71; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.emotion-card:after,.collection-photo:after,.gallery-item button:after`.

- opacity:0
- transition:opacity .45s
- mix-blend-mode:soft-light

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-934065ec9b3e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
