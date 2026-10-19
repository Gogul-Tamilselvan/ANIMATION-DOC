---
name: fx-5f8cfa93b2b8
description: "Recreate .js .gjm [data reveal] transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .js .gjm [data reveal] transition

Use the [implementation guide](../../documentation/fx-5f8cfa93b2b8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/mens.css) around lines 391–395; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.js .gjm [data-reveal]`.

- opacity: 0
- transform: translateY(22px)
- transition: opacity 0.85s cubic-bezier(0.2, 1, 0.3, 1) var(--d, 0s), transform 0.85s cubic-bezier(0.2, 1, 0.3, 1) var(--d, 0s)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-5f8cfa93b2b8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
