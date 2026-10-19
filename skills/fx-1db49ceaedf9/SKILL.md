---
name: fx-1db49ceaedf9
description: "Recreate .burger i interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .burger i interaction

Use the [implementation guide](../../documentation/fx-1db49ceaedf9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 925–933; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.burger i`.

- .burger i { display: block;
  height: 1.5px;
  border-radius: 1px;
  background: #f1ede2;
  transition: transform 420ms cubic-bezier(.16, .8, .26, 1), opacity 300ms ease; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-1db49ceaedf9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
