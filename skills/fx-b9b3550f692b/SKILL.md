---
name: fx-b9b3550f692b
description: "Recreate .lang-btn interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .lang-btn interaction

Use the [implementation guide](../../documentation/fx-b9b3550f692b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/hero.css) around lines 212–227; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.lang-btn`.

- .lang-btn { padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  font-family: 'Jost', sans-serif;
  font-weight: 300;
  font-size: clamp(10px, 1.43vh, 13px);
  letter-spacing: 0.14em;
  line-height: 1;
  color: var(--text-cream);
  opacity: 0.5;
  transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-b9b3550f692b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
