---
name: fx-6d53c2b9e664
description: "Recreate .polaroid photo  img, .polaroid photo  video transition from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# .polaroid photo > img, .polaroid photo > video transition

Use the [implementation guide](../../documentation/fx-6d53c2b9e664.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/app/globals.css) around lines 615–622; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.polaroid-photo > img,
  .polaroid-photo > video`.

- @layer components
- transform: scale(1)
- transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@layer components"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-6d53c2b9e664/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
