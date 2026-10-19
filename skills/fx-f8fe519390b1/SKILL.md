---
name: fx-f8fe519390b1
description: "Recreate .card:hover .logo Wrap, .board:hover .logo Wrap state interaction from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# .card:hover .logo Wrap, .board:hover .logo Wrap state interaction

Use the [implementation guide](../../documentation/fx-f8fe519390b1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Experience/Experience.module.css) around lines 247–251; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.card:hover .logoWrap,
.board:hover .logoWrap`.

- transform: translateY(-4px) scale(1.03)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-f8fe519390b1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
