---
name: fx-7225441711e8
description: "Recreate .rail--r a interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .rail--r a interaction

Use the [implementation guide](../../documentation/fx-7225441711e8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 1041–1050; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.rail--r a`.

- .rail--r a { display: grid;
  place-items: center;
  width: clamp(26px, 2vw, 32px);
  height: clamp(26px, 2vw, 32px);
  color: var(--ui-3);
  transition: color 420ms ease, transform 500ms cubic-bezier(.16, .8, .26, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-7225441711e8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
