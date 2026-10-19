---
name: fx-01d73897bac7
description: "Recreate Experience icon and hairline hover from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Experience icon and hairline hover

Use the [implementation guide](../../documentation/fx-01d73897bac7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/sections/Experience.tsx) around lines 59–119; the excerpt alone may depend on its surrounding state.

Trigger: Viewport / hover. 

- Card stagger.12s; hover changes icon border/text/blur500ms and draws bottom hairline scaleX0 to1 over700ms.

Keep the original React / Framer Motion / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-01d73897bac7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
