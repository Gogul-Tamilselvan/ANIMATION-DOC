---
name: fx-a8bee3981b67
description: "Recreate .is-tagged .hero__tagline interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .is-tagged .hero__tagline interaction

Use the [implementation guide](../../documentation/fx-a8bee3981b67.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 356–366; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.is-tagged .hero__tagline`.

- .is-tagged .hero__tagline { opacity: 1;
  transform: translate3d(0, 0, 0);
  filter: blur(0px);
  transition:
    opacity   1500ms cubic-bezier(.26, 0, .26, 1),
    filter    1500ms cubic-bezier(.26, 0, .26, 1),
    transform 1800ms cubic-bezier(.16, .8, .26, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-a8bee3981b67/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
