---
name: fx-e2d014e2ab62
description: "Recreate .f cap transition from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .f cap transition

Use the [implementation guide](../../documentation/fx-e2d014e2ab62.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/finale.css) around lines 93–109; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.f-cap`.

- transform: uppercase
- opacity: 0
- transform: translateY(10px)
- transition: opacity 1s ease calc(var(--li, 0) * 0.15s),
              transform 1.2s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--li, 0) * 0.15s)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e2d014e2ab62/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
