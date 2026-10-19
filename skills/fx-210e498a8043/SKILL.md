---
name: fx-210e498a8043
description: "Recreate .gjbn:has(.gjbn ph gold.is past:not(.is out)) .gjbn bangle.is focus img state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjbn:has(.gjbn ph gold.is past:not(.is out)) .gjbn bangle.is focus img state interaction

Use the [implementation guide](../../documentation/fx-210e498a8043.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/bangles.css) around lines 233–237; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.gjbn:has(.gjbn__ph--gold.is-past:not(.is-out)) .gjbn__bangle.is-focus img`.

- filter: drop-shadow(0 14px 22px rgba(150, 108, 44, 0.22))
          drop-shadow(0 0 18px rgba(214, 170, 80, 0.5))
          brightness(1.05)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-210e498a8043/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
