---
name: fx-ea5e196c7b29
description: "Recreate .icon-btn interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .icon-btn interaction

Use the [implementation guide](../../documentation/fx-ea5e196c7b29.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/hero.css) around lines 255–269; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.icon-btn`.

- .icon-btn { position: relative;
  width: clamp(18px, 2.55vh, 23px);
  height: clamp(18px, 2.55vh, 23px);
  padding: 0;
  border: none;
  background: none;
  color: var(--text-cream);
  cursor: pointer;
  opacity: 0.85;
  transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-ea5e196c7b29/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
