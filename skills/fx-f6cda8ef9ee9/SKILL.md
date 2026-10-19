---
name: fx-f6cda8ef9ee9
description: "Recreate .epilogue heading visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .epilogue heading visual treatment

Use the [implementation guide](../../documentation/fx-f6cda8ef9ee9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/epilogue.css) around lines 62–83; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.epilogue-heading`.

- text-transform: uppercase;
- background: linear-gradient(180deg,
- -webkit-background-clip: text;
- background-clip: text;
- filter:
- drop-shadow(0 1px 1px rgba(255, 255, 250, 0.22))
- drop-shadow(0 3px 24px rgba(6, 8, 14, 0.9));
- opacity: 0;
- will-change: opacity, transform, filter;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-f6cda8ef9ee9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
