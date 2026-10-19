---
name: fx-226dd13fb2bf
description: "Recreate .ingredient panel visual treatment from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ingredient panel visual treatment

Use the [implementation guide](../../documentation/fx-226dd13fb2bf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/globals.css) around lines 309–312; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.ingredient-panel`.

- backdrop-filter:blur(10px);
- -webkit-backdrop-filter:blur(10px);
- box-shadow:0 30px 60px -40px #3c292366;
- opacity:0;
- transition:opacity .6s,transform .8s cubic-bezier(.2,.8,.2,1),visibility 0s linear .6s

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-226dd13fb2bf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
