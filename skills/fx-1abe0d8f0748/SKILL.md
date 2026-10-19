---
name: fx-1abe0d8f0748
description: "Recreate .nav-island interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .nav-island interaction

Use the [implementation guide](../../documentation/fx-1abe0d8f0748.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 65–75; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.nav-island`.

- .nav-island { pointer-events: auto; position: relative; width: var(--wrap); margin-inline: auto; height: 62px;
  display: flex; align-items: center; gap: 16px; padding: 0 9px 0 18px; border-radius: 40px;
  background: rgb(252 252 252 / .8);
  border: 1px solid rgb(12 52 116 / .08);
  backdrop-filter: blur(18px) saturate(1.5); -webkit-backdrop-filter: blur(18px) saturate(1.5);
  box-shadow: 0 1px 0 rgb(255 255 255 / .7) inset, 0 12px 34px -20px rgb(12 52 116 / .4);
  color: #102d57;
  transition: width .7s var(--ease), height .5s var(--ease), box-shadow .4s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-1abe0d8f0748/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
