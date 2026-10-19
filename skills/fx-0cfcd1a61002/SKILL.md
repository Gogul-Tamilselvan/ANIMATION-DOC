---
name: fx-0cfcd1a61002
description: "Recreate Center-out distressed title formation from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Center-out distressed title formation

Use the [implementation guide](../../documentation/fx-0cfcd1a61002.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/scene/timeline.js) around lines 1–106; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Time-sampled sequence walks figure from darkness at .3s, materializes center-out GIREESH at 2.1s, drops welcome with overshoot at 2.9s, slides chips at3.2s, ticks arrows/dots at3.5s, draws header at4s; ambient at5.7s.
- export const T = {
- export const CUES = [

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-0cfcd1a61002/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
