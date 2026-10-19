---
name: fx-40a69056aad6
description: "Recreate .is-ready .hero-copy interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .is-ready .hero-copy interaction

Use the [implementation guide](../../documentation/fx-40a69056aad6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/globals.css) around lines 456–460; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.is-ready .hero-copy`.

- .is-ready .hero-copy { clip-path: inset(0);
  transition: clip-path 1.5s 0.7s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-40a69056aad6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
