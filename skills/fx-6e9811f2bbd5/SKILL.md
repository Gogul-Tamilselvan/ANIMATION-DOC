---
name: fx-6e9811f2bbd5
description: "Recreate .connect cta:hover .connect cta arrow, .connect cta:focus visible .connect cta arrow state interaction from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# .connect cta:hover .connect cta arrow, .connect cta:focus visible .connect cta arrow state interaction

Use the [implementation guide](../../documentation/fx-6e9811f2bbd5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/app/globals.css) around lines 706–709; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.connect-cta:hover .connect-cta__arrow,
  .connect-cta:focus-visible .connect-cta__arrow`.

- @layer components
- transform: translate(6px, -6px) rotate(-45deg)

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@layer components"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-6e9811f2bbd5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
