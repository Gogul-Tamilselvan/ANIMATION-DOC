---
name: fx-2a82f6b9dc1f
description: "Recreate .btn:not(.text):hover .icon svg state interaction from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# .btn:not(.text):hover .icon svg state interaction

Use the [implementation guide](../../documentation/fx-2a82f6b9dc1f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/components/ui/Button.module.css) around lines 113–115; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.btn:not(.text):hover .icon svg`.

- transform: translate(1px, -1px)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-2a82f6b9dc1f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
