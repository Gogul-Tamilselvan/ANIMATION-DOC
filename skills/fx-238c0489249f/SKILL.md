---
name: fx-238c0489249f
description: "Recreate .scroll cue line::after animation from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .scroll cue line::after animation

Use the [implementation guide](../../documentation/fx-238c0489249f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/stage.css) around lines 172–182; the excerpt alone may depend on its surrounding state.

Trigger: Continuous / element mounted. Target: `.scroll-cue-line::after`.

- background: linear-gradient(to bottom, transparent, var(--gold-bright));
- animation: cue-drop 2.6s cubic-bezier(0.65, 0, 0.35, 1) infinite;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-238c0489249f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
