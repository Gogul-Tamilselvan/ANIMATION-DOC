---
name: fx-aaaa244be65d
description: "Recreate .patmo rays transition from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# .patmo rays transition

Use the [implementation guide](../../documentation/fx-aaaa244be65d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/app/globals.css) around lines 955–971; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.patmo-rays`.

- filter: blur(20px)
- mix-blend-mode: screen
- opacity: 0.4
- mask-image: radial-gradient(120% 90% at 50% 0%, #000, transparent 74%)
- mask-image: radial-gradient(120% 90% at 50% 0%, #000, transparent 74%)
- animation: rayDrift 42s ease-in-out infinite

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-aaaa244be65d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
