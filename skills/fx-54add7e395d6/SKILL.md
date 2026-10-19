---
name: fx-54add7e395d6
description: "Recreate .nav-link.is-current::after interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .nav-link.is-current::after interaction

Use the [implementation guide](../../documentation/fx-54add7e395d6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 106–107; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.nav-link.is-current::after`.

- .nav-link.is-current::after { content: ''; position: absolute; left: 50%; bottom: 2px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: var(--blue) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-54add7e395d6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
