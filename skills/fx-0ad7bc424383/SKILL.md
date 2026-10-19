---
name: fx-0ad7bc424383
description: "Recreate .bs-arch::after interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .bs-arch::after interaction

Use the [implementation guide](../../documentation/fx-0ad7bc424383.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section5.css) around lines 233–246; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.bs-arch::after`.

- .bs-arch::after { content: '';
  position: absolute;
  inset: 8px 8px 0 8px;
  border-radius: 999px 999px 0 0;
  border: 1px solid rgba(242, 228, 202, 0.8);
  border-bottom: none;
  opacity: 0;
  transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
  z-index: 3; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-0ad7bc424383/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
