---
name: fx-31f784e16be7
description: "Recreate .vid-frame interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .vid-frame interaction

Use the [implementation guide](../../documentation/fx-31f784e16be7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 615–621; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.vid-frame`.

- .vid-frame { position: relative; left: 50%; translate: -50% 0; overflow: hidden; border-radius: 28px;
  width: min(calc(100vw - 32px), calc((100svh - var(--hdr) - 150px) * 16 / 9)); aspect-ratio: 16 / 9;
  background: #f4f7fd; box-shadow: 0 60px 120px -60px rgb(12 52 116 / .5), 0 0 0 1px rgb(12 52 116 / .07);
  transform-origin: 50% 45%; will-change: transform; transition: box-shadow .4s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-31f784e16be7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
