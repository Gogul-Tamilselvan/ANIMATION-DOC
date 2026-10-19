---
name: fx-a0d61db3ae82
description: "Recreate .sr-glow interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sr-glow interaction

Use the [implementation guide](../../documentation/fx-a0d61db3ae82.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 2756–2764; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.sr-glow`.

- .sr-glow { background:
    radial-gradient(38% 44% at 68% 58%, rgba(150, 30, 14, 0.3) 0%, rgba(60, 10, 5, 0.14) 46%, transparent 74%),
    radial-gradient(60% 34% at 68% 100%, rgba(150, 30, 14, 0.2), transparent 72%);
  opacity: calc(0.4 + 0.6 * var(--srIn));
  transition: opacity 1.4s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-a0d61db3ae82/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
