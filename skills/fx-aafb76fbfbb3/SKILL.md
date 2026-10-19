---
name: fx-aafb76fbfbb3
description: "Recreate .marquee track transition from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# .marquee track transition

Use the [implementation guide](../../documentation/fx-aafb76fbfbb3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/app/globals.css) around lines 483–487; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.marquee-track`.

- @layer components
- animation: marquee-drift var(--marquee-duration, 22s) linear infinite

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@layer components"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-aafb76fbfbb3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
