---
name: fx-8dbeb2a360bb
description: "Recreate .hero image,.reveal pending,.project visual,.project visualimg,.reactive control,.reactive control:hover,.reactive control:active,.reactive control .icon state interaction from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hero image,.reveal pending,.project visual,.project visual>img,.reactive control,.reactive control:hover,.reactive control:active,.reactive control .icon state interaction

Use the [implementation guide](../../documentation/fx-8dbeb2a360bb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/styles.css) around lines 225–225; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.hero-image,.reveal-pending,.project-visual,.project-visual>img,.reactive-control,.reactive-control:hover,.reactive-control:active,.reactive-control .icon`.

- @media(prefers-reduced-motion:reduce)
- transform:none!important

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media(prefers-reduced-motion:reduce)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-8dbeb2a360bb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
