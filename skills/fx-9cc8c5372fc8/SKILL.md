---
name: fx-9cc8c5372fc8
description: "Recreate Keyframes: portrait settle from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: portrait settle

Use the [implementation guide](../../documentation/fx-9cc8c5372fc8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/styles.css) around lines 217–217; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.intro-active .hero-image`.

- @media(max-width:720px)
- transform:scale(1.065)
- filter:brightness(.82)
- transform:scale(1.02)
- filter:brightness(1)
- Exact keyframe stops: from{transform:scale(1.065);filter:brightness(.82)}to{transform:scale(1.02);filter:brightness(1)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media(max-width:720px)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-9cc8c5372fc8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
