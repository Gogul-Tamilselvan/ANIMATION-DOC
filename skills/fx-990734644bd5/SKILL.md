---
name: fx-990734644bd5
description: "Recreate .gjr thumb:hover .gjr card, .gjr thumb:focus visible .gjr card state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjr thumb:hover .gjr card, .gjr thumb:focus visible .gjr card state interaction

Use the [implementation guide](../../documentation/fx-990734644bd5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/rings.css) around lines 496–501; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gjr__thumb:hover .gjr__card,
.gjr__thumb:focus-visible .gjr__card`.

- transform: translateY(-6px)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-990734644bd5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
