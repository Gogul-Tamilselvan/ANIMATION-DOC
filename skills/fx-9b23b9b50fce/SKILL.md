---
name: fx-9b23b9b50fce
description: "Recreate .rb-glow interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .rb-glow interaction

Use the [implementation guide](../../documentation/fx-9b23b9b50fce.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 2407–2417; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.rb-glow`.

- .rb-glow { inset: -6% -12%;
  background:
    radial-gradient(32% 40% at 50% 54%,
      rgba(120, 20, 9, 0.24) 0%, rgba(46, 8, 4, 0.12) 48%, transparent 74%),
    radial-gradient(60% 34% at 50% 102%, rgba(140, 26, 12, 0.18), transparent 72%);
  opacity: calc(0.35 + 0.65 * var(--rbIn));
  transition: opacity 1.2s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-9b23b9b50fce/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
