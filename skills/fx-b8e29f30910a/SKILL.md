---
name: fx-b8e29f30910a
description: "Recreate .gjm panel:hover .gjm hang, .gjm panel:focus visible .gjm hang state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjm panel:hover .gjm hang, .gjm panel:focus visible .gjm hang state interaction

Use the [implementation guide](../../documentation/fx-b8e29f30910a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/mens.css) around lines 120–123; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gjm__panel:hover .gjm__hang,
.gjm__panel:focus-visible .gjm__hang`.

- transform: translateY(-1.2cqw) scale(1.04)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-b8e29f30910a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
