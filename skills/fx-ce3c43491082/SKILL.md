---
name: fx-ce3c43491082
description: "Recreate Multicolor inset-lit contact pill from Portfolio2-main using the preserved source implementation. Use when this exact effect is requested."
---

# Multicolor inset-lit contact pill

Use the [implementation guide](../../documentation/fx-ce3c43491082.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Portfolio2-main/src/components/ContactButton.tsx) around lines 6–23; the excerpt alone may depend on its surrounding state.

Trigger: Static rendered component. 

- 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',

Keep the original React / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-ce3c43491082/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
