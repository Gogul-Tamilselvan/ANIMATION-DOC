---
name: fx-9dcec85ef60c
description: "Recreate snow · create Snowfield from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# snow · create Snowfield

Use the [implementation guide](../../documentation/fx-9dcec85ef60c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/fx/snow.js) around lines 24–53; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const flakes = Array.from({ length: FLAKES }, () => ({
- const ice = Array.from({ length: ICE }, () => ({
- const fog = Array.from({ length: Math.max(3, Math.round(quality.fogSprites * 0.6)) }, (_, i) => ({

Keep the original GSAP / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-9dcec85ef60c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
