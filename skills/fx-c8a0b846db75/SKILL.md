---
name: fx-c8a0b846db75
description: "Recreate .gjmc display sweep.is on i transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjmc display sweep.is on i transition

Use the [implementation guide](../../documentation/fx-c8a0b846db75.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/men-chains.css) around lines 295–295; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.gjmc-display__sweep.is-on i`.

- animation: gjmc-sweep-move 1.5s cubic-bezier(0.35, 0, 0.25, 1) forwards

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-c8a0b846db75/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
