---
name: fx-a1a0a7ccfc88
description: "Recreate .face visual treatment from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# .face visual treatment

Use the [implementation guide](../../documentation/fx-a1a0a7ccfc88.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/ProductSystem.module.css) around lines 175–188; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.face`.

- backdrop-filter: blur(14px) saturate(1.3)
- backdrop-filter: blur(14px) saturate(1.3)
- transform: translateZ(calc(var(--thick) / 2))

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-a1a0a7ccfc88/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
