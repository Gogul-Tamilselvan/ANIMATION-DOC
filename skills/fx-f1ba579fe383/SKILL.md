---
name: fx-f1ba579fe383
description: "Recreate Five-chain elliptical turntable from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Five-chain elliptical turntable

Use the [implementation guide](../../documentation/fx-f1ba579fe383.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/js/men-chains.js) around lines 1–297; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `[data-stage-mc]`.

- Pinned scroll rotates five chains in an evenly spaced ring; desktop radius .33W and tilt .07H, back scale.4 opacity.2; compact radius.42W back scale.32 opacity.14. Reflections and masked gold sweep accompany center hold.
- const SETTINGS = {
- const CIRCLE = {
- const N = chains.length;
- const TWO_PI = Math.PI * 2;

Keep the original requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-f1ba579fe383/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
