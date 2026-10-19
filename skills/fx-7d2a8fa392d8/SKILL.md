---
name: fx-7d2a8fa392d8
description: "Recreate .floor visual treatment from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# .floor visual treatment

Use the [implementation guide](../../documentation/fx-7d2a8fa392d8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Journey/Journey.module.css) around lines 25–39; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.floor`.

- transform: translateX(-50%) perspective(700px) rotateX(64deg)
- transform-origin: center bottom
- mask-image: linear-gradient(180deg, transparent 0%, #000 55%, #000 100%)
- mask-image: linear-gradient(180deg, transparent 0%, #000 55%, #000 100%)
- opacity: 0.75

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-7d2a8fa392d8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original component context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
