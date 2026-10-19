---
name: fx-e2f8b269bbcf
description: "Recreate .reveal.is-in interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .reveal.is-in interaction

Use the [implementation guide](../../documentation/fx-e2f8b269bbcf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 815–825; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.reveal.is-in`.

- .reveal.is-in { opacity: 1;
  transform: translate3d(0, 0, 0);
  filter: blur(0px);
  transition:
    opacity 1100ms cubic-bezier(.26, 0, .26, 1),
    filter 1100ms cubic-bezier(.26, 0, .26, 1),
    transform 1300ms cubic-bezier(.16, .8, .26, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-e2f8b269bbcf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
