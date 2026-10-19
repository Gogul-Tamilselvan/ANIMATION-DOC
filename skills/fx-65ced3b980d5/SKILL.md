---
name: fx-65ced3b980d5
description: "Recreate .jon finale name visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .jon finale name visual treatment

Use the [implementation guide](../../documentation/fx-65ced3b980d5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/jon.css) around lines 159–177; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.jon-finale-name`.

- text-transform: uppercase;
- background: linear-gradient(180deg, #f4f7fa 14%, var(--frost) 52%, #6d84a6 92%);
- -webkit-background-clip: text;
- background-clip: text;
- filter: drop-shadow(0 0 46px rgba(140, 180, 224, 0.28));
- opacity: 0;
- will-change: opacity, transform, filter;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-65ced3b980d5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
