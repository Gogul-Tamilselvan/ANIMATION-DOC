---
name: fx-012914f9a423
description: "Recreate .gjr piece transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjr piece transition

Use the [implementation guide](../../documentation/fx-012914f9a423.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/rings.css) around lines 75–80; the excerpt alone may depend on its surrounding state.

Trigger: JavaScript-updated progress variables. Target: `.gjr__piece`.

- transform: translate3d(0, calc(var(--drop) * (1 - var(--pn, 0)) * 100cqh), 0)
- transition: transform 0.18s cubic-bezier(0.25, 0.6, 0.3, 1)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-012914f9a423/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
