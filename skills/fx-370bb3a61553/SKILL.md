---
name: fx-370bb3a61553
description: "Recreate .chrono title, .chrono rail, .chrono hint, .chrono note transition from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .chrono title, .chrono rail, .chrono hint, .chrono note transition

Use the [implementation guide](../../documentation/fx-370bb3a61553.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/chrono.css) around lines 57–67; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.chrono__title,
.chrono__rail,
.chrono__hint,
.chrono__note`.

- opacity: 0
- transform: translateY(10px)
- transition: opacity 1.1s var(--ease-out), transform 1.2s var(--ease-out)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-370bb3a61553/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
