---
name: fx-de2bcafd43ce
description: "Recreate .autoplay-toggle interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .autoplay-toggle interaction

Use the [implementation guide](../../documentation/fx-de2bcafd43ce.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 200–201; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.autoplay-toggle`.

- .autoplay-toggle { display: inline-flex; align-items: center; gap: 7px; margin-right: auto; padding: 6px 11px; border-radius: 20px; border: 1px solid #0c347420; font-size: 9.5px; color: var(--muted); transition: .25s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-de2bcafd43ce/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
