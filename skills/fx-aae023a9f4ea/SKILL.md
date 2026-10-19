---
name: fx-aae023a9f4ea
description: "Recreate .moments-arrows .icon-button:hover interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .moments-arrows .icon-button:hover interaction

Use the [implementation guide](../../documentation/fx-aae023a9f4ea.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 579–583; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.moments-arrows .icon-button:hover`.

- .moments-arrows .icon-button:hover { background: var(--cream);
  color: var(--ink); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-aae023a9f4ea/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
