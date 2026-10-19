---
name: fx-b90de8f2f25f
description: "Recreate .site-header.is-scrolled .nav-island interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .site-header.is-scrolled .nav-island interaction

Use the [implementation guide](../../documentation/fx-b90de8f2f25f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 75–76; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.site-header.is-scrolled .nav-island`.

- .site-header.is-scrolled .nav-island { width: min(var(--wrap), 1200px); height: 58px; box-shadow: 0 1px 0 rgb(255 255 255 / .7) inset, 0 18px 40px -18px rgb(12 52 116 / .45) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-b90de8f2f25f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
