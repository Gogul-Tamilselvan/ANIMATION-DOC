---
name: fx-4829e330613e
description: "Recreate .is-revealed .hero__media interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .is-revealed .hero__media interaction

Use the [implementation guide](../../documentation/fx-4829e330613e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 121–131; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.is-revealed .hero__media`.

- .is-revealed .hero__media { opacity: 1;
  transform: scale(1);
  filter: blur(0px);
  transition:
    opacity 1750ms cubic-bezier(.33, 0, .25, 1),
    filter  2000ms cubic-bezier(.30, 0, .20, 1),
    transform 3200ms cubic-bezier(.16, .84, .28, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-4829e330613e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
