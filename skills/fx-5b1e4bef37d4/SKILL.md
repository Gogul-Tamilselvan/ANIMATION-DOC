---
name: fx-5b1e4bef37d4
description: "Recreate #stay finder visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# #stay finder visual treatment

Use the [implementation guide](../../documentation/fx-5b1e4bef37d4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/reference-layout.css) around lines 7–10; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `#stay-finder`.

- grid-template-columns:minmax(220px,1.5fr) repeat(2,minmax(150px,1fr)) minmax(118px,.7fr) minmax(170px,.95fr);
- box-shadow:0 18px 45px #4b0b1b14;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-5b1e4bef37d4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
