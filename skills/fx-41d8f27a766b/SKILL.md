---
name: fx-41d8f27a766b
description: "Recreate .gjws card img transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjws card img transition

Use the [implementation guide](../../documentation/fx-41d8f27a766b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/weight-scheme.css) around lines 114–120; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.gjws__card img`.

- filter: drop-shadow(0 22px 26px rgba(90, 65, 20, 0.24)) drop-shadow(0 48px 46px rgba(60, 40, 10, 0.18))
- transition: filter 0.4s ease

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-41d8f27a766b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
