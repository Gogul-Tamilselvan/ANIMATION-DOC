---
name: fx-71ce1a3d75dc
description: "Recreate &. header scroll visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# &. header scroll visual treatment

Use the [implementation guide](../../documentation/fx-71ce1a3d75dc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/header/plugins/scroll/scroll.scss) around lines 1–9; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `&.--header-scroll`.

- // position: fixed;
position: sticky;
top: 0;
right: 0;
left: 0;
z-index: 50;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-71ce1a3d75dc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
