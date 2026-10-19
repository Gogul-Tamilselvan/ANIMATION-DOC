---
name: fx-3a29ffd68660
description: "Recreate fire · create Firefield from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# fire · create Firefield

Use the [implementation guide](../../documentation/fx-3a29ffd68660.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/fx/fire.js) around lines 25–74; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const embers = Array.from({ length: EMBERS }, () => ({ alive: false }))
- const sparks = Array.from({ length: SPARKS }, () => ({ alive: false }))
- const ash = Array.from({ length: ASH }, () => ({
- const smoke = Array.from({ length: Math.max(3, Math.round(quality.fogSprites * 0.6)) }, (_, i) => ({

Keep the original GSAP / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-3a29ffd68660/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
