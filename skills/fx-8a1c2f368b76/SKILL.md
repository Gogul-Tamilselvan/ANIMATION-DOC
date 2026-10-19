---
name: fx-8a1c2f368b76
description: "Recreate .section[data revealed] .tile:hover .tile Body state interaction from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# .section[data revealed] .tile:hover .tile Body state interaction

Use the [implementation guide](../../documentation/fx-8a1c2f368b76.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Work.module.css) around lines 183–185; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.section[data-revealed] .tile:hover .tileBody`.

- @media (hover: hover)
- transform: translate3d(0, -6px, 24px)

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (hover: hover)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-8a1c2f368b76/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
