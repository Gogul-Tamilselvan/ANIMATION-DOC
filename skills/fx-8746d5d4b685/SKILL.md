---
name: fx-8746d5d4b685
description: "Recreate .is welcome .welcome transition from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .is welcome .welcome transition

Use the [implementation guide](../../documentation/fx-8746d5d4b685.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/app.css) around lines 288–297; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.is-welcome .welcome`.

- opacity: 1
- filter: blur(0)
- transform: translate(-50%, -50%)
- transition:
    transform .82s cubic-bezier(.14, .86, .22, 1.06),
    opacity .34s ease-out,
    filter .5s var(--ease-out)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-8746d5d4b685/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
