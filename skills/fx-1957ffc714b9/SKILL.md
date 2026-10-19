---
name: fx-1957ffc714b9
description: "Recreate aurora configured keyframes from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# aurora configured keyframes

Use the [implementation guide](../../documentation/fx-1957ffc714b9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/tailwind.config.ts) around lines 177–213; the excerpt alone may depend on its surrounding state.

Trigger: Animation utility class. 

- Glow x-6 to6%,y0 to-4%,rotate0 to8deg,opacity.55 to.85 over18s; configured reusable Tailwind animation primitive.

Keep the original Tailwind CSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-1957ffc714b9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
