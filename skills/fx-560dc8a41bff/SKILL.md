---
name: fx-560dc8a41bff
description: "Recreate Gallery image zoom and caption reveal from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Gallery image zoom and caption reveal

Use the [implementation guide](../../documentation/fx-560dc8a41bff.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/sections/Gallery.tsx) around lines 53–113; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / viewport / scroll according to component. 

- Image scales to 1.07 over 1200ms; gradient strengthens and caption rises/fades over 500ms on group hover.

Keep the original React / Framer Motion implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-560dc8a41bff/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
