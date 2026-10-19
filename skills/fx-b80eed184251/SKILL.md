---
name: fx-b80eed184251
description: "Recreate men chains — original sequence from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# men chains — original sequence

Use the [implementation guide](../../documentation/fx-b80eed184251.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/js/men-chains.js) around lines 1–341; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `[data-stage-mc], .gjmc-track, .gjmc-stage, .gjmc-env, .gjmc-light--bloom, .gjmc-light--sheen, .gjmc-light--floor, .gjmc-displays, [data-current], [data-total], .gjmc-progress, [data-announce]`.

- ========================================================================== Geetha Jewellers — men's chains stage Same pinned-track mechanism as js/stage.js (the homepage hero): a tall track pins a 100vh stage and scroll progress becomes a continuous slot value t (0 … 4). Unlike the hero's straight left/right fan, the five chains sit on an evenly-spaced circle (a turntable, seen slightly from above): as t advances every chain's angle turns in step, so the whole ring rotates and the next chain swings smoothly round to the front — settling centre-stage with its mirror reflection and a golden light-sweep flash — while the others arc around behind it. ==========================================================================
- const SETTINGS = {
- const CIRCLE = {
- const N = chains.length;
- const TWO_PI = Math.PI * 2;

Keep the original requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-b80eed184251/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
