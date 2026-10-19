---
name: fx-ec9555f68be3
description: "Recreate .nav-link::after interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .nav-link::after interaction

Use the [implementation guide](../../documentation/fx-ec9555f68be3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/hero.css) around lines 167–180; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.nav-link::after`.

- .nav-link::after { content: '';
  position: absolute;
  left: 0;
  right: 0.24em;                                                        
  bottom: -0.75em;
  height: 1px;
  background: var(--text-cream);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-ec9555f68be3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
