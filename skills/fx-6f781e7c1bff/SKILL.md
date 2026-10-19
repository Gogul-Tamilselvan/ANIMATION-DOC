---
name: fx-6f781e7c1bff
description: "Recreate .gjbn:has(.gjbn ph gold.is past:not(.is out)) .gjbn bangle.is focus  div, .gjbn.is settled .gjbn bangle s.is focus  div transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjbn:has(.gjbn ph gold.is past:not(.is out)) .gjbn bangle.is focus > div, .gjbn.is settled .gjbn bangle s.is focus > div transition

Use the [implementation guide](../../documentation/fx-6f781e7c1bff.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/bangles.css) around lines 245–246; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.gjbn:has(.gjbn__ph--gold.is-past:not(.is-out)) .gjbn__bangle.is-focus > div,
.gjbn.is-settled .gjbn__bangle--s.is-focus > div`.

- transition: scale 0.6s cubic-bezier(0.22, 1, 0.36, 1)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-6f781e7c1bff/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
