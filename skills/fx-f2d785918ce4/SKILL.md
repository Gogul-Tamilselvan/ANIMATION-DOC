---
name: fx-f2d785918ce4
description: "Recreate .nav-link interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .nav-link interaction

Use the [implementation guide](../../documentation/fx-f2d785918ce4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/hero.css) around lines 153–167; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.nav-link`.

- .nav-link { position: relative;
  font-family: 'Jost', sans-serif;
  font-weight: 400;
  font-size: clamp(10px, 1.43vh, 13px);
  letter-spacing: 0.24em;
  text-transform: uppercase;
  line-height: 1;
  color: var(--text-cream);
  text-decoration: none;
  opacity: 0.82;
  transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-f2d785918ce4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
