---
name: fx-86c4168d8b8b
description: "Recreate .gjbn cards li.is past .gjbn card img::after transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjbn cards li.is past .gjbn card img::after transition

Use the [implementation guide](../../documentation/fx-86c4168d8b8b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/bangles.css) around lines 648–655; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.gjbn__cards li.is-past .gjbn__card-img::after`.

- transform: translateX(-110%)
- animation: gjbn-flash 0.8s ease-out 0.12s both

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-86c4168d8b8b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
