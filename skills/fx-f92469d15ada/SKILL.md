---
name: fx-f92469d15ada
description: "Recreate .gj menu close transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gj menu close transition

Use the [implementation guide](../../documentation/fx-f92469d15ada.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/stage.css) around lines 367–381; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.gj-menu__close`.

- opacity: 0
- transform: rotate(-90deg)
- transition: opacity 0.35s ease 0.15s, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.15s, color 0.3s ease

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-f92469d15ada/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
