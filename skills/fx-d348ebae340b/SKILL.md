---
name: fx-d348ebae340b
description: "Recreate .gje panel:hover .gje hang, .gje panel:focus visible .gje hang state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gje panel:hover .gje hang, .gje panel:focus visible .gje hang state interaction

Use the [implementation guide](../../documentation/fx-d348ebae340b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/earrings.css) around lines 108–109; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gje__panel:hover .gje__hang,
.gje__panel:focus-visible .gje__hang`.

- transform: translateY(-8px)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-d348ebae340b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
