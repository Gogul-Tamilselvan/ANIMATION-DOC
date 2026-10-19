---
name: fx-9911f360bb37
description: "Recreate .mega-icon interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mega-icon interaction

Use the [implementation guide](../../documentation/fx-9911f360bb37.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 130–131; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.mega-icon`.

- .mega-icon { width: 36px; height: 36px; border-radius: 11px; display: grid; place-items: center; flex-shrink: 0; background: #eef3fa; color: #1b3fc7; transition: transform .35s var(--ease) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-9911f360bb37/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
