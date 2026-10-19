---
name: fx-069af3c58394
description: "Recreate .lvl i interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .lvl i interaction

Use the [implementation guide](../../documentation/fx-069af3c58394.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 1119–1130; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.lvl i`.

- .lvl i { width: 2px;
  height: 100%;
  border-radius: 1px;
  background: currentColor;
  opacity: .55;
  transform: scaleY(.34);
  transform-origin: 50% 100%;
  transition: transform 600ms cubic-bezier(.22, .61, .28, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-069af3c58394/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
