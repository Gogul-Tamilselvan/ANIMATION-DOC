---
name: fx-faca3115f449
description: "Recreate .video Layer visual treatment from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# .video Layer visual treatment

Use the [implementation guide](../../documentation/fx-faca3115f449.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/Hero.module.css) around lines 52–60; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.videoLayer`.

- clip-path: inset(calc((1 - var(--c)) * 50%) 0)
- opacity: calc(0.35 + var(--c) * 0.65)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-faca3115f449/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
